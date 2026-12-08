import { textValue } from "./expressApp.js";

export function parsePrompt(body) {
  return { prompt: textValue(body, "prompt", 2000) };
}
