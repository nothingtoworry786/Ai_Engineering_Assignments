import { textValue, ValidationFailure } from "./apiShell.js";

export function parseChatRequest(body) {
  const prompt = textValue(body, "prompt", 2000);
  const allowExpenseWrite = body.allowExpenseWrite ?? false;
  if (typeof allowExpenseWrite !== "boolean") {
    throw new ValidationFailure("allowExpenseWrite must be true or false");
  }
  return { prompt, allowExpenseWrite };
}
