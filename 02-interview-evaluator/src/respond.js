import express from "express";

export class InvalidRequest extends Error {}

export function nonEmptyString(body, key, maxLength = 4000) {
  const raw = body[key];
  if (typeof raw !== "string" || !raw.trim()) {
    throw new InvalidRequest(`${key} must be a non-empty string`);
  }
  if (raw.length > maxLength) {
    throw new InvalidRequest(`${key} must be at most ${maxLength} characters`);
  }
  return raw.trim();
}

export function handlePost({ path, parse, call }) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.post(path, async (req, res) => {
    let payload;
    try {
      const body = req.body;
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new InvalidRequest("Request body must be a JSON object");
      }
      payload = parse(body);
    } catch (err) {
      if (!(err instanceof InvalidRequest)) throw err;
      return res.status(400).json({ error: err.message });
    }

    try {
      const answer = await call(payload);
      if (typeof answer !== "string" || !answer.trim()) {
        throw new Error("Empty answer from the model");
      }
      return res.json({ response: answer.trim() });
    } catch (err) {
      console.error("Model call failed:", err.message);
      return res.status(502).json({ error: "AI service failed. Please try again." });
    }
  });

  // Body parser errors land here: bad JSON, oversized payload.
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    return res.status(status).json({ error: status === 500 ? "Internal server error" : "Invalid request body" });
  });

  return app;
}
