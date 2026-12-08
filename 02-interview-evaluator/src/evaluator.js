import { ChatGoogle } from "@langchain/google";
import { envOrThrow } from "./settings.js";
import { makeMessages } from "./template.js";

// Single chat model reused across requests.
const chat = new ChatGoogle({
  model: envOrThrow("GEMINI_MODEL"),
  apiKey: envOrThrow("GEMINI_API_KEY"),
  temperature: 0.2,
  maxRetries: 2,
});

export async function gradeAnswer(request) {
  const reply = await chat.invoke(makeMessages(request), { timeout: 30_000 });
  return reply.text;
}
