// Asks the page the 20 test questions in a real browser and saves each answer with its source cards.
// AI Connect, its guards, the tools and the page run as they do for a visitor. Only the wallet is played: it sends the
// chat's request to Gemini, since a test cannot sign in to a visitor's account. Start `npm run dev` first.
//   GEMINI_API_KEY=... npx tsx scripts/check-answers.ts [first question] [last question]

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";

const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";
const API = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const SITE = process.env.SITE ?? "http://localhost:3000";
const questions = JSON.parse(readFileSync("test/questions.json", "utf8"));
const first = Number(process.argv[2] ?? 1);
const asked = questions.slice(first - 1, Number(process.argv[3] ?? questions.length));

interface Call { id: string; name: string; arguments: Record<string, unknown> }
interface Message { role: string; content: string | { text?: string }[]; toolCalls?: Call[]; name?: string }
interface Params { messages: Message[]; tools?: { name: string; description: string; inputSchema: unknown }[] }

const textOf = (content: Message["content"]) =>
  typeof content === "string" ? content : content.map(({ text }) => text ?? "").join("\n");

// Gemini signs its calls and wants them back as it wrote them, so its own turn is kept by the id of its first call.
const turns = new Map<string, unknown>();
let calls = 0;

async function askGemini({ messages, tools }: Params) {
  const system = messages.filter(({ role }) => role === "system").map(({ content }) => textOf(content)).join("\n\n");
  const contents: { role: string; parts: unknown[] }[] = [];
  for (const { role, content, toolCalls, name } of messages) {
    if (role === "system") continue;
    if (role === "tool") {
      const part = { functionResponse: { name, response: { result: textOf(content) } } };
      const last = contents.at(-1);
      if (last?.role === "user") last.parts.push(part);
      else contents.push({ role: "user", parts: [part] });
    } else if (toolCalls?.length) contents.push(turns.get(toolCalls[0]!.id) as (typeof contents)[0]);
    else contents.push({ role: role === "assistant" ? "model" : "user", parts: [{ text: textOf(content) }] });
  }
  const declarations = tools?.map(({ name, description, inputSchema }) => ({ name, description, parametersJsonSchema: inputSchema }));
  const body = JSON.stringify({
    contents,
    ...(system && { systemInstruction: { parts: [{ text: system }] } }),
    ...(declarations?.length && { tools: [{ functionDeclarations: declarations }] }),
  });
  for (let attempt = 1; ; attempt += 1) {
    const headers = { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" };
    const response = await fetch(API, { method: "POST", headers, body });
    if (response.ok) return readTurn(await response.json());
    if (attempt === 5 || ![429, 500, 503].includes(response.status)) {
      throw new Error(`Gemini ${response.status}: ${(await response.text()).slice(0, 400)}`);
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 3000));
  }
}

function readTurn(reply: any) {
  const content = reply.candidates[0].content;
  const parts: any[] = content?.parts ?? [];
  const toolCalls = parts.filter((part) => part.functionCall).map(({ functionCall }) => ({
    id: `call-${(calls += 1)}`, name: functionCall.name, arguments: functionCall.args ?? {},
  }));
  if (toolCalls.length) turns.set(toolCalls[0]!.id, content);
  const text = parts.filter((part) => part.text && !part.thought).map((part) => part.text).join("");
  return { text, toolCalls };
}

// tsx names inner functions through this helper, which the page does not have.
const NAME_HELPER = "globalThis.__name = (value) => value";

const browser = await chromium.launch({ channel: "chrome", args: ["--no-sandbox"] });
mkdirSync("answers", { recursive: true });

interface Question { question: string; expected_file: string; expected_page: number; reference_answer: string }

async function check({ question, expected_file, expected_page, reference_answer }: Question, index: number) {
  const page = await browser.newPage({ viewport: { width: Number(process.env.WIDTH ?? 1280), height: 900 } });
  page.on("pageerror", (error) => console.error("page error:", error.message));
  if (process.env.SDK) {
    await page.route("https://cdn.jsdelivr.net/**", (route) =>
      route.fulfill({ path: `${process.env.SDK}/${route.request().url().split("/dist/")[1]}`, headers: { "access-control-allow-origin": "*" } }));
  }
  await page.exposeFunction("askGemini", askGemini);
  await page.addInitScript(NAME_HELPER);
  await page.addInitScript((model) => {
    Object.assign(window, {
      aiwallet: {
        isAIWallet: true,
        host: "extension",
        onLink: () => () => undefined,
        request: async (method: string, params: unknown, onEvent?: (event: unknown) => void) => {
          if (method === "status" || method === "connect") return { connected: true, providerName: "Gemini", model };
          if (method !== "chat") return {};
          const { text, toolCalls } = await (window as any).askGemini(JSON.parse(JSON.stringify(params)));
          if (toolCalls.length) return { message: { role: "assistant", content: text, toolCalls }, finishReason: "toolCalls", model };
          onEvent?.({ kind: "start", providerName: "Gemini", model });
          onEvent?.({ kind: "text", delta: text });
          return { message: { role: "assistant", content: text }, finishReason: "stop", model };
        },
      },
    });
  }, MODEL);
  await page.goto(SITE);
  const chat = page.locator("aiconnect-chat");
  await chat.getByRole("textbox", { name: "Ask a question" }).fill(question);
  await chat.getByRole("button", { name: "Send" }).click();
  await chat.getByRole("button", { name: "Stop" }).waitFor({ state: "detached", timeout: 60_000 }).catch(() => {});
  await page.waitForTimeout(700);
  const answer = (await chat.locator(".aic-answer").last().innerText().catch(() => "(no answer)")).trim();
  const cards = await page.locator(".source").evaluateAll((items) => items.map((item) => JSON.parse((item as HTMLElement).dataset.source!)));
  const cardRight = cards.some((card) => card.file === expected_file && card.page === expected_page);
  if (cards.length) await page.locator(".source").first().click();
  await page.waitForTimeout(1200);
  await page.screenshot({ fullPage: true, path: `answers/${index + 1}.png` });
  console.log(`${index + 1}. ${question}\n   expected: ${reference_answer}\n   answer:   ${answer.replaceAll("\n", " ")}\n   right page on a card: ${cardRight}`);
  await page.close();
  return { question, reference_answer, answer, cards, cardRight };
}

// Five pages at a time, so the 20 questions take about a minute.
const results: Awaited<ReturnType<typeof check>>[] = [];
for (let start = 0; start < asked.length; start += 5) {
  const batch: Question[] = asked.slice(start, start + 5);
  results.push(...(await Promise.all(batch.map((question, index) => check(question, first - 1 + start + index)))));
}
await browser.close();
writeFileSync(`answers/answers-${first}.json`, JSON.stringify({ model: MODEL, date: new Date().toISOString(), results }, null, 2));
console.log(`${results.filter(({ cardRight }) => cardRight).length} of ${results.length} show the right page.`);
process.exit(0);
