import { servePost } from "./apiShell.js";
import { parseChatRequest } from "./parseChat.js";

export const CHAT_ROUTE = "/expenses/chat";

export const createChatApp = (chat) =>
  servePost({ path: CHAT_ROUTE, parse: parseChatRequest, run: chat });
