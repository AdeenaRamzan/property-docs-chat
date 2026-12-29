// The MCP server the chat reads the documents through. Both tools only read, so AI Connect runs them with no
// approval card. The server keeps no state and needs no key.

import { type CallToolResult, createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { DOCUMENTS } from "./pages.js";
import { PASSAGES, search } from "./search.js";

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const TITLES = DOCUMENTS.map(({ file, title }) => `${file} (${title})`).join("; ");
const FILES = DOCUMENTS.map(({ file }) => file) as [string, ...string[]];

const answer = (data: unknown): CallToolResult => ({ content: [{ type: "text", text: JSON.stringify(data) }] });
const refuse = (message: string): CallToolResult => ({ content: [{ type: "text", text: message }], isError: true });

export const mcp = createMcpHandler(() => {
  const server = new McpServer({ name: "property-docs", title: "Property documents", version: "0.1.0" });

  server.registerTool(
    "search_documents",
    {
      title: "Search the documents",
      description:
        `Find the sections that answer a question, each with its file, title and page. The documents: ${TITLES}. ` +
        "Search in English with the words a contract would use, such as termination for breaking a lease. " +
        "Search again with other words before you say the documents do not cover something.",
      inputSchema: z.object({ query: z.string().trim().min(1).max(300).describe("Words to look for, in English") }),
      annotations: READ_ONLY,
    },
    ({ query }) => answer({ passages: search(query) }),
  );

  server.registerTool(
    "read_page",
    {
      title: "Read a page",
      description: "Read one whole page of a document, when a section alone does not settle the question.",
      inputSchema: z.object({ file: z.enum(FILES), page: z.number().int().min(1) }),
      annotations: READ_ONLY,
    },
    ({ file, page }) => {
      const passages = PASSAGES.filter((passage) => passage.file === file && passage.page === page);
      return passages.length ? answer({ passages }) : refuse(`${file} has no page ${page}.`);
    },
  );

  return server;
});
