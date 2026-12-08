import { ChatGoogle } from "@langchain/google";
import { createAgent } from "langchain";
import { requireEnv } from "./env.js";
import { SYSTEM_PROMPT } from "./service.js";
import { tools } from "./tools.js";

const llm = new ChatGoogle({
  model: requireEnv("GEMINI_MODEL"),
  apiKey: requireEnv("GEMINI_API_KEY"),
  temperature: 0.2,
  maxRetries: 2,
});

export const agent = createAgent({ model: llm, tools, systemPrompt: SYSTEM_PROMPT });
