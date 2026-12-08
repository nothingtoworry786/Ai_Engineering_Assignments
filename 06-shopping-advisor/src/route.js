export const ROUTE = "/shopping/chat";

import { servePost } from "./apiShell.js";

function parseBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Request body must be a JSON object");
  }
  return body;
}

export const createApp = (chat) =>
  servePost({ path: ROUTE, parse: parseBody, run: chat });
