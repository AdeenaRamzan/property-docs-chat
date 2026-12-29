import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { describe, expect, test } from "vitest";
import { handleMcp } from "../src/app.js";
import { PASSAGES, search } from "../src/search.js";
// @ts-expect-error The page's own script has no types.
import { sourcesOf } from "../public/sources.js";
import questions from "./questions.json" with { type: "json" };

const ADDRESS = "https://papers.example/api/mcp";

async function connect() {
  const client = new Client({ name: "test", version: "1.0.0" });
  const fetch = (url: string | URL, init?: RequestInit) => handleMcp(new Request(url, init));
  await client.connect(new StreamableHTTPClientTransport(new URL(ADDRESS), { fetch }));
  return client;
}

const textOf = (result: unknown) => (result as { content: { text: string }[] }).content[0]!.text;

describe("search", () => {
  // The visitor's words as typed. In the chat the model writes the query and may search twice.
  test("finds the right page in the first five sections for at least 19 of the 20 questions", () => {
    const found = questions.filter(({ question, expected_file, expected_page }) =>
      search(question).some(({ file, page }) => file === expected_file && page === expected_page),
    );
    expect(found.length).toBeGreaterThanOrEqual(19);
  });

  test("returns nothing for words no document holds", () => {
    expect(search("quantum zebra")).toEqual([]);
  });
});

describe("MCP server", () => {
  test("offers two tools, both read only", async () => {
    const { tools } = await (await connect()).listTools();
    expect(tools.map(({ name }) => name)).toEqual(["search_documents", "read_page"]);
    expect(tools.every(({ annotations }) => annotations?.readOnlyHint)).toBe(true);
  });

  test("answers a search with the file and the page", async () => {
    const result = await (await connect()).callTool({ name: "search_documents", arguments: { query: "pet fee dog" } });
    expect(JSON.parse(textOf(result)).passages[0]).toMatchObject({ file: "lease_agreement_maple_court.pdf", page: 2 });
  });

  test("says so when a page does not exist", async () => {
    const call = { name: "read_page", arguments: { file: "lease_agreement_maple_court.pdf", page: 9 } };
    const result = await (await connect()).callTool(call);
    expect(result.isError).toBe(true);
  });

  test("refuses a browser on another site, a GET and an oversized body", async () => {
    const post = (headers: Record<string, string>) => handleMcp(new Request(ADDRESS, { method: "POST", headers, body: "{}" }));
    expect((await post({ origin: "https://other.example" })).status).toBe(403);
    expect((await post({ "content-length": "999999" })).status).toBe(413);
    expect((await handleMcp(new Request(ADDRESS))).status).toBe(405);
  });
});

describe("source cards", () => {
  const tools = [{ result: JSON.stringify({ passages: PASSAGES }) }];

  test("show the section the answer rests on", () => {
    const answer = "Yes, one dog under 25 kg. A $300 fee and $35 a month (Residential Lease Agreement, page 2).";
    expect(sourcesOf(tools, answer)[0].heading).toBe("Section 4: Pets");
  });

  test("prefer the section over the document's opening lines", () => {
    const answer = "The monthly rent for Unit 4B at Maple Court Apartments is $1,850, due on the 1st day of each month. (Residential Lease Agreement, page 1)";
    expect(sourcesOf(tools, answer)[0].heading).toBe("Section 2: Rent");
  });

  test("show nothing when the answer names no page, or a page the tools never returned", () => {
    expect(sourcesOf(tools, "The documents do not say.")).toEqual([]);
    expect(sourcesOf(tools, "See the Residential Lease Agreement, page 9.")).toEqual([]);
    expect(sourcesOf([{ result: "Tool error: down" }], "Residential Lease Agreement, page 2.")).toEqual([]);
  });
});
