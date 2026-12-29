// The reader beside the chat, and the source cards under each answer that turn it to the right page.

import { sourcesOf } from "/sources.js";

const byId = (id) => document.getElementById(id);
const [picker, paper, previous, next, position, original] = ["document", "paper", "previous", "next", "position", "original"].map(byId);
const documents = await (await fetch("/pages.json")).json();
const open = { file: documents[0].file, page: 1, heading: null };

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function draw() {
  const { title, pages } = documents.find(({ file }) => file === open.file);
  const { sections } = pages[open.page - 1];
  paper.replaceChildren(...sections.map(({ heading, text }) => {
    const section = element("section", "", heading === open.heading ? "found" : "");
    section.append(element(heading === title ? "h2" : "h3", heading), element("p", text));
    return section;
  }));
  picker.value = open.file;
  position.textContent = `Page ${open.page} of ${pages.length}`;
  previous.disabled = open.page === 1;
  next.disabled = open.page === pages.length;
  original.href = `/docs/${open.file}#page=${open.page}`;
}

function show(change) {
  Object.assign(open, { heading: null }, change);
  draw();
}

picker.append(...documents.map(({ file, title }) => new Option(title, file)));
picker.addEventListener("change", () => show({ file: picker.value, page: 1 }));
previous.addEventListener("click", () => show({ page: open.page - 1 }));
next.addEventListener("click", () => show({ page: open.page + 1 }));
draw();

const chat = document.querySelector("aiconnect-chat");
chat.renderToolResults = (turn) => {
  const sources = sourcesOf(turn.tools, turn.answer ?? "");
  if (!sources.length) return null;
  const list = element("ul", "", "sources");
  for (const { file, title, page, heading } of sources) {
    const button = element("button", "", "source");
    button.type = "button";
    button.append(element("strong", heading), element("span", `${title}, page ${page}`));
    button.dataset.source = JSON.stringify({ file, page, heading });
    const item = element("li");
    item.append(button);
    list.append(item);
  }
  return list;
};

chat.addEventListener("click", (event) => {
  const button = event.target.closest?.(".source");
  if (!button) return;
  show(JSON.parse(button.dataset.source));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  paper.focus({ preventScroll: true });
  paper.querySelector(".found")?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
});
