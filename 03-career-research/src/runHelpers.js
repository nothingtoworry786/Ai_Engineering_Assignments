// Stop conditions for one request: how many steps, how long.
export const RUN_LIMITS = { recursionLimit: 15, timeout: 90_000 };

export function answerText(messages) {
  const last = messages.at(-1);
  if (!last || last.type !== "ai" || last.tool_calls?.length) {
    throw new Error("The agent did not produce a final answer");
  }
  const text = last.text?.trim();
  if (!text) throw new Error("The agent returned an empty answer");
  return text;
}

export function printSteps(messages) {
  for (const message of messages) {
    if (message.type === "ai") {
      for (const call of message.tool_calls ?? []) {
        console.log(`[tool request] ${call.name} ${JSON.stringify(call.args)}`);
      }
    } else if (message.type === "tool") {
      console.log(`[tool result] ${message.name} status=${message.status ?? "success"}`);
    }
  }
}
