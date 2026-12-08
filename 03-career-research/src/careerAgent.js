import { ChatGoogle } from "@langchain/google";
import { TavilySearch } from "@langchain/tavily";
import { createAgent } from "langchain";
import { requireValue } from "./setup.js";
import { AGENT_INSTRUCTIONS } from "./analyze.js";

requireValue("TAVILY_API_KEY");

const llm = new ChatGoogle({
  model: requireValue("GEMINI_MODEL"),
  apiKey: requireValue("GEMINI_API_KEY"),
  temperature: 0.2,
  maxRetries: 2,
});

const webSearch = new TavilySearch({ maxResults: 5, topic: "general" });

export const careerAgent = createAgent({
  model: llm,
  tools: [webSearch],
  systemPrompt: AGENT_INSTRUCTIONS,
});
