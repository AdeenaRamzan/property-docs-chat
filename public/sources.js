// Picks the passages an answer rests on. They come from the tool results and never from the model's words, so a card
// cannot show a page or a sentence that is not in the documents.

export function passagesOf(tools) {
  const seen = new Map();
  for (const { result } of tools) {
    let passages = [];
    try {
      passages = JSON.parse(result).passages ?? [];
    } catch {
      // A failed call answers in plain text and brings no passage.
    }
    for (const passage of passages) seen.set(`${passage.file} ${passage.page} ${passage.heading}`, passage);
  }
  return [...seen.values()];
}

const figuresOf = (text) => new Set(text.match(/\d[\d,.]*\d|\d/g) ?? []);
const wordsOf = (text) => new Set(text.toLowerCase().match(/\p{L}{4,}/gu) ?? []);
const shared = (a, b) => [...a].filter((item) => b.has(item)).length;

// Of the passages found, the ones whose document and page the answer names, closest to its wording first.
export function sourcesOf(tools, answer, limit = 2) {
  const text = answer.toLowerCase();
  const pages = new Set([...text.matchAll(/(\d+)\s*[)\].,;]|(\d+)\s*$/g)].map((match) => Number(match[1] ?? match[2])));
  const figures = figuresOf(answer);
  const words = wordsOf(answer);
  return passagesOf(tools)
    .filter(({ title, page }) => pages.has(page) && title.toLowerCase().split(": ").some((part) => text.includes(part)))
    .map((passage) => {
      const score = 3 * shared(figuresOf(passage.text), figures) + shared(wordsOf(`${passage.heading} ${passage.text}`), words);
      // A document's opening lines hold its names and address, which most answers repeat without resting on them.
      return { passage, score: passage.heading === passage.title ? score / 3 : score };
    })
    .sort((a, b) => b.score - a.score)
    .filter(({ score }, _, [best]) => score > 0 && score >= best.score / 2)
    .slice(0, limit)
    .map(({ passage }) => passage);
}
