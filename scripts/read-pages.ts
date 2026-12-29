// Reads each PDF of public/docs once, when a document changes, and writes its pages and sections to the two files
// that use them: src/pages.ts for the search, public/pages.json for the page's reader. Needs `pdftotext` (poppler).

import { execFileSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";

const FOLDER = "public/docs";
const HEADING = /^(?:(?:Section|Rule|Part) \w+: .+|[A-Z][^.]{4,60}\?)$/;

const documents = readdirSync(FOLDER).filter((file) => file.endsWith(".pdf")).sort().map((file) => {
  const text = execFileSync("pdftotext", ["-layout", `${FOLDER}/${file}`, "-"], { encoding: "utf8" });
  const pages = text.split("\f").map((page) => page.trim()).filter(Boolean);
  const title = pages[0]!.split("\n")[0]!.trim();
  return { file, title, pages: pages.map((page, index) => ({ page: index + 1, sections: sectionsOf(page, title) })) };
});

function sectionsOf(page: string, title: string) {
  const sections: { heading: string; text: string }[] = [];
  for (const line of page.split("\n").map((item) => item.trim()).filter(Boolean)) {
    if (line === title || HEADING.test(line)) sections.push({ heading: line, text: "" });
    else if (sections.length) sections.at(-1)!.text = `${sections.at(-1)!.text} ${line}`.trim();
    else sections.push({ heading: title, text: line });
  }
  return sections;
}

const json = JSON.stringify(documents, null, 2);
writeFileSync("public/pages.json", `${json}\n`);
writeFileSync("src/pages.ts", `// Written by scripts/read-pages.ts. Do not edit by hand.
export interface PropertyDocument {
  file: string;
  title: string;
  pages: { page: number; sections: { heading: string; text: string }[] }[];
}

export const DOCUMENTS: PropertyDocument[] = ${json};
`);
console.log(documents.map((d) => `${d.file}: ${d.pages.length} pages`).join("\n"));
