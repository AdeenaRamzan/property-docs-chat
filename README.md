# Property documents chat

Ask five property documents a question. Each answer shows the section it came from, and one click opens that page with the section marked.

![A street of five buildings, one for each document. The chat answers a question about Airbnb and the reader marks the rule it came from](docs/screenshot.png)

It is built on [AI Connect](https://github.com/tensorpass/aiconnect), the SDK that runs a site's AI on each visitor's own AI account. This site has no AI key and no AI bill.

The five documents are invented samples: a lease, building rules, a seller disclosure, a listing agreement and a tenant FAQ.

## Why the page matters

A tenant or an agent cannot act on "the chat said so". They need the clause. So the source cards come from the search results and never from the model's words: a card cannot show a page or a sentence that is not in the documents. When the documents do not cover a question, the chat is told to say so.

## How it works

```
Visitor ──▶ <aiconnect-chat> ──▶ the visitor's own AI account
                  │
                  ├── search_documents ─┐
                  ├── read_page ────────┴─▶ /api/mcp (this site, read only)
                  │
                  └── source cards ──▶ the reader turns to the page
```

| Part | File |
| - | - |
| MCP server with two read only tools | `src/mcp.ts` |
| Search, BM25 over 42 sections, no AI and no database | `src/search.ts` |
| Origin and size checks | `src/app.ts` |
| Which section an answer rests on | `public/sources.js` |
| The street that opens the documents | `public/street.js` |
| Reader and cards, through the element's `renderToolResults` | `public/page.js` |

## What was measured

Measured on 29 December 2026 on the 20 questions in `test/questions.json`, which have a known answer and page.

| Check | Result |
| - | - |
| Search alone, with the question as typed: right page in the first five sections | 19 of 20 |
| Whole chat in Chrome, with Gemini 3.5 Flash-Lite: right page on a source card | 20 of 20 |

The search misses "Can an owner list their condo on Airbnb?", since the rules say "holiday rental websites". In the chat, the model chooses the search words and finds it.

In the whole chat run, AI Connect, its guards, the tools and the page were the real ones. The wallet was a stand-in that sent the request to Gemini. One answer left out part of the rule: for cancelling the listing it gave the costs and not the 14 days notice, which its source card shows. Twenty questions on five short documents is a small test.

The live site was also asked one question from an iPhone with no account, through TensorPass's free answers. It gave the right answer and the right page.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm test
```

To repeat the whole chat run, start `npm run dev`, then `GEMINI_API_KEY=... npx tsx scripts/check-answers.ts`. It needs Chrome.

To use other documents, put text PDFs in `public/docs`, then run `npm run pages` (needs `pdftotext`) and check the headings it found in `src/pages.ts`.

## Put it online

1. Import the repository in Vercel. It needs no settings and no secret.
2. Create a TensorPass site key for the domain: `npx @tensorpass/aiconnect site-key <domain>`.
3. Put your key in `data-site-key` on the AI Connect script tag in `public/index.html`, in place of this site's. The key is public. With it, a visitor gets three free answers with no account.

## Limits

- The reader shows the text of the page. "Open the PDF" shows the original.
- Scanned PDFs are not read, since there is no OCR here.
- Free answers go through TensorPass to an AI provider that may train on them, so do not put private documents behind them.
- The answers are information from the documents, not legal advice.

## Credits

Fonts: Overpass and Source Serif 4, under the SIL Open Font License (`public/fonts`).

By Adeena Ramzan, built with Claude Code (Claude Opus 5.6).
