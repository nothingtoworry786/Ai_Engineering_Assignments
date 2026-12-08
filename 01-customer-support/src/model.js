import { GoogleGenAI } from "@google/genai";
import { getRequiredEnv } from "./config.js";
import { ASSISTANT_RULES, buildRequestText } from "./messages.js";

// Built once at import time, not per request.
const client = new GoogleGenAI({
  apiKey: getRequiredEnv("GEMINI_API_KEY"),
  httpOptions: { timeout: 30_000 },
});

const modelName = getRequiredEnv("GEMINI_MODEL");

export async function draftReply(customer) {
  const result = await client.models.generateContent({
    model: modelName,
    contents: buildRequestText(customer),
    config: { systemInstruction: ASSISTANT_RULES, temperature: 0.3 },
  });
  return result.text;
}
