import { BadInputError, readString } from "./endpoint.js";

export const ALLOWED_TONES = ["professional", "friendly", "apologetic"];

export function parseCustomerRequest(body) {
  const customerName = readString(body, "customerName", 100);
  const complaint = readString(body, "complaint");
  const tone = readString(body, "tone", 20);

  if (!ALLOWED_TONES.includes(tone)) {
    throw new BadInputError(`tone must be one of: ${ALLOWED_TONES.join(", ")}`);
  }

  return { customerName, complaint, tone };
}
