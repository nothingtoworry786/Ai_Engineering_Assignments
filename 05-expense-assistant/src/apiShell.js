import express from "express";

export class ValidationFailure extends Error {}

export function textValue(body, key, maxLength = 4000) {
  const val = body[key];
  if (typeof val !== "string" || !val.trim()) {
    throw new ValidationFailure(`${key} must be a non-empty string`);
  }
  if (val.length > maxLength) {
    throw new ValidationFailure(`${key} must be at most ${maxLength} characters`);
  }
  return val.trim();
}

export function servePost({ path, parse, run }) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.post(path, async (req, res) => {
    let input;
    try {
      const body = req.body;
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new ValidationFailure("Request body must be a JSON object");
      }
      input = parse(body);
    } catch (error) {
      if (!(error instanceof ValidationFailure)) throw error;
      return res.status(400).json({ error: error.message });
    }

    try {
      const answer = await run(input);
      if (typeof answer !== "string" || !answer.trim()) {
        throw new Error("Empty answer from the model");
      }
      return res.json({ response: answer.trim() });
    } catch (error) {
      console.error("AI request failed:", error.message);
      return res.status(502).json({ error: "AI service failed. Please try again." });
    }
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status >= 400 && error.status < 500 ? error.status : 500;
    return res
      .status(status)
      .json({ error: status === 500 ? "Internal server error" : "Invalid request body" });
  });

  return app;
}
