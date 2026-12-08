import { requireString, ValidationError } from "./http.js";

export function validate(body) {
  const prompt = requireString(body, "prompt", 2000);
  const { allowExpenseWrite = false } = body;
  if (typeof allowExpenseWrite !== "boolean") {
    throw new ValidationError("allowExpenseWrite must be true or false");
  }
  return { prompt, allowExpenseWrite };
}
