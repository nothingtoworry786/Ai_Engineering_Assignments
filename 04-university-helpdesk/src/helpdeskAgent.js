import { ChatGoogle } from "@langchain/google";
import { createAgent } from "langchain";
import { requireValue } from "./config.js";
import { HELPDESK_RULES } from "./helpdeskChat.js";
import { universityInfoTool } from "./lookup.js";

const llm = new ChatGoogle({
  model: requireValue("GEMINI_MODEL"),
  apiKey: requireValue("GEMINI_API_KEY"),
  temperature: 0.2,
  maxRetries: 2,
});

export const helpdeskAgent = createAgent({
  model: llm,
  tools: [universityInfoTool],
  systemPrompt: HELPDESK_RULES,
});
