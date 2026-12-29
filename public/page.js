// The reader beside the chat, and the source cards under each answer that turn it to the right page.

import { sourcesOf } from "/sources.js";
import { buildStreet, placeOf } from "/street.js";

const byId = (id) => document.getElementById(id);
const [paper, previous, next, position, original] = ["paper", "previous", "next", "position", "original"].map(byId);
const documents = await (await fetch("/pages.json")).json();
const open = { file: "lease_agreement_maple_court.pdf", page: 1, heading: null };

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
    const lines = [element(heading === title ? "h2" : "h3"), element("p")];
    // The spans carry the marker, which follows each line of the text.
    lines[0].append(element("span", heading));
    lines[1].append(element("span", text));
    section.append(...lines);
    return section;
  }));
  light(open.file);
  position.textContent = `Page ${open.page} of ${pages.length}`;
  previous.disabled = open.page === 1;
  next.disabled = open.page === pages.length;
  original.href = `/docs/${open.file}#page=${open.page}`;
}

function show(change) {
  Object.assign(open, { heading: null }, change);
  draw();
}

const light = buildStreet(byId("street"), (file) => {
  show({ file, page: 1 });
  reveal(paper);
});
previous.addEventListener("click", () => show({ page: open.page - 1 }));
next.addEventListener("click", () => show({ page: open.page + 1 }));
draw();

// Brings a part of the page into view when it is out of it, as the reader is on a phone.
function reveal(target) {
  const { top, bottom } = target.getBoundingClientRect();
  if (top >= 0 && bottom <= innerHeight) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const block = target.offsetHeight > innerHeight * 0.7 ? "start" : "center";
  target.scrollIntoView({ block, behavior: calm ? "auto" : "smooth" });
}

const excerpt = (text) => (text.length > 120 ? `${text.slice(0, text.lastIndexOf(" ", 120))}…` : text);

const chat = document.querySelector("aiconnect-chat");
chat.renderToolResults = (turn) => {
  const sources = sourcesOf(turn.tools, turn.answer ?? "");
  if (!sources.length) return null;
  const list = element("ul", "", "sources");
  for (const { file, page, heading, text } of sources) {
    const button = element("button", "", "source");
    button.type = "button";
    button.append(element("mark", heading), element("q", excerpt(text)), element("span", `${placeOf(file)}, page ${page}`));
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
  paper.focus({ preventScroll: true });
  reveal(paper.querySelector(".found") ?? paper);
});
