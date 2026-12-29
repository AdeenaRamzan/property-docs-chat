// Ranks the sections of the documents for a question with BM25. The model writes the query, so plain word matching
// does well here: when a first search misses, the model searches again with other words.

import { DOCUMENTS } from "./pages.js";

export interface Passage {
  file: string;
  title: string;
  page: number;
  heading: string;
  text: string;
}

const K1 = 1.2;
const B = 0.75;
const STOP_WORDS = new Set(
  ("a an and are at be by can do does for from has have how i if in is it many me much my of on or that the their " +
    "there they this to was what when where which who will with you your").split(" "),
);

export const PASSAGES: Passage[] = DOCUMENTS.flatMap(({ file, title, pages }) =>
  pages.flatMap(({ page, sections }) => sections.map((section) => ({ file, title, page, ...section }))),
);

// "deposits", "deposited" and "deposit" count as one word.
function stem(word: string): string {
  return word.length > 4 ? word.replace(/(?:ing|ed|es|s)$/, "") : word.replace(/s$/, "");
}

export function wordsOf(text: string): string[] {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  return words.filter((word) => !STOP_WORDS.has(word)).map(stem);
}

// The title counts too, so "Harbor View pool" prefers Harbor View's own rules.
const INDEX = PASSAGES.map((passage) => {
  const words = wordsOf(`${passage.title} ${passage.heading} ${passage.text}`);
  const counts = new Map<string, number>();
  for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
  return { passage, counts, length: words.length };
});
const AVERAGE_LENGTH = INDEX.reduce((sum, entry) => sum + entry.length, 0) / INDEX.length;

function weightOf(word: string): number {
  const holding = INDEX.filter(({ counts }) => counts.has(word)).length;
  return Math.log(1 + (INDEX.length - holding + 0.5) / (holding + 0.5));
}

export function search(query: string, limit = 5): Passage[] {
  const words = [...new Set(wordsOf(query))].map((word) => ({ word, weight: weightOf(word) }));
  return INDEX.map(({ passage, counts, length }) => {
    const score = words.reduce((sum, { word, weight }) => {
      const count = counts.get(word) ?? 0;
      return sum + (weight * count * (K1 + 1)) / (count + K1 * (1 - B + (B * length) / AVERAGE_LENGTH));
    }, 0);
    return { passage, score };
  })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ passage }) => passage);
}
