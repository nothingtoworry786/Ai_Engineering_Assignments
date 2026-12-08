import express from "express";

export class BadInputError extends Error {}

export function readString(body, key, maxLength = 4000) {
  const value = body[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new BadInputError(`${key} must be a non-empty string`);
  }
  if (value.length > maxLength) {
    throw new BadInputError(`${key} must be at most ${maxLength} characters`);
  }
  return value.trim();
}

// Every service in this repo answers the same way:
// 400 bad input, 502 the model failed or said nothing, 200 { response }.
export function jsonEndpoint({ route, parse, run }) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.post(route, async (req, res) => {
    let input;
    try {
      const body = req.body;
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new BadInputError("Request body must be a JSON object");
      }
      input = parse(body);
    } catch (error) {
      if (!(error instanceof BadInputError)) throw error;
      return res.status(400).json({ error: error.message });
    }

    try {
      const text = await run(input);
      if (typeof text !== "string" || !text.trim()) {
        throw new Error("The model returned an empty answer");
      }
      return res.json({ response: text.trim() });
    } catch (error) {
      console.error("AI request failed:", error.message);
      return res.status(502).json({ error: "AI service failed. Please try again." });
    }
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status >= 400 && error.status < 500 ? error.status : 500;
    const message = status === 500 ? "Internal server error" : "Invalid request body";
    return res.status(status).json({ error: message });
  });

  return app;
}
