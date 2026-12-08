import { ChatGoogle } from "@langchain/google";
import { TavilySearch } from "@langchain/tavily";
import { createAgent } from "langchain";
import { requireEnv } from "./env.js";
import { SYSTEM_PROMPT } from "./service.js";
import { storeTools } from "./tools.js";

requireEnv("TAVILY_API_KEY");

const llm = new ChatGoogle({
  model: requireEnv("GEMINI_MODEL"),
  apiKey: requireEnv("GEMINI_API_KEY"),
  temperature: 0.2,
  maxRetries: 2,
});

const search = new TavilySearch({ maxResults: 5, topic: "general" });

export const agent = createAgent({
  model: llm,
  tools: [...storeTools, search],
  systemPrompt: SYSTEM_PROMPT,
});
