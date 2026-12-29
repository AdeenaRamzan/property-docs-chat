// Answers one request to /api/mcp. Only this site's own page may call it from a browser: another origin gets 403, as
// the MCP specification asks. A client outside a browser sends no Origin and is answered.

import { mcp } from "./mcp.js";

const MAX_BODY_BYTES = 64 * 1024;

export async function handleMcp(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && !isOwnOrigin(request, origin)) return new Response(null, { status: 403 });
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { allow: "POST" } });
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return new Response(null, { status: 413 });
  return mcp.fetch(request);
}

function isOwnOrigin(request: Request, origin: string): boolean {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? new URL(request.url).host;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
