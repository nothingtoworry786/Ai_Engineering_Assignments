import { servePost } from "./expressApp.js";
import { parsePrompt } from "./parsePrompt.js";

export const HELPDESK_ROUTE = "/helpdesk/chat";

export const createChatApp = (chat) =>
  servePost({ path: HELPDESK_ROUTE, parse: parsePrompt, run: chat });
