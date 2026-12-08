import { ChatGoogle } from "@langchain/google";
import { createAgent } from "langchain";
import { requireValue } from "./settings.js";
import { CHAT_RULES } from "./chat.js";
import { expenseTools } from "./toolkit.js";

const llm = new ChatGoogle({
  model: requireValue("GEMINI_MODEL"),
  apiKey: requireValue("GEMINI_API_KEY"),
  temperature: 0.2,
  maxRetries: 2,
});

export const expenseAgent = createAgent({
  model: llm,
  tools: expenseTools,
  systemPrompt: CHAT_RULES,
});
