import express from "express";

export class InvalidBody extends Error {}

export function fieldText(body, key, maxLength = 4000) {
  const val = body[key];
  if (typeof val !== "string" || !val.trim()) {
    throw new InvalidBody(`${key} must be a non-empty string`);
  }
  if (val.length > maxLength) {
    throw new InvalidBody(`${key} must be at most ${maxLength} characters`);
  }
  return val.trim();
}

export function expressRoute({ url, read, ask }) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.post(url, async (req, res) => {
    let input;
    try {
      const body = req.body;
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new InvalidBody("Request body must be a JSON object");
      }
      input = read(body);
    } catch (err) {
      if (!(err instanceof InvalidBody)) throw err;
      return res.status(400).json({ error: err.message });
    }

    try {
      const answer = await ask(input);
      if (typeof answer !== "string" || !answer.trim()) {
        throw new Error("Empty answer from the model");
      }
      return res.json({ response: answer.trim() });
    } catch (err) {
      console.error("AI request failed:", err.message);
      return res.status(502).json({ error: "AI service failed. Please try again." });
    }
  });

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    return res
      .status(status)
      .json({ error: status === 500 ? "Internal server error" : "Invalid request body" });
  });

  return app;
}
