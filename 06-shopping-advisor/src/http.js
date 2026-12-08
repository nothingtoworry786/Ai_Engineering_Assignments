import express from "express";

export class ValidationError extends Error {}

export function requireString(body, field, maxLength = 4000) {
  const value = body[field];
  if (typeof value !== "string" || !value.trim()) {
    throw new ValidationError(`${field} must be a non-empty string`);
  }
  if (value.length > maxLength) {
    throw new ValidationError(`${field} must be at most ${maxLength} characters`);
  }
  return value.trim();
}

/**
 * One POST route with the common contract:
 * 400 for invalid input, 502 for a failed or empty AI answer,
 * 200 with { response } otherwise.
 */
export function createJsonApp({ route, validate, generate }) {
  const app = express();
  app.use(express.json({ limit: "100kb" }));

  app.post(route, async (req, res) => {
    let input;
    try {
      const body = req.body;
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new ValidationError("Request body must be a JSON object");
      }
      input = validate(body);
    } catch (error) {
      if (!(error instanceof ValidationError)) throw error;
      return res.status(400).json({ error: error.message });
    }

    try {
      const text = await generate(input);
      if (typeof text !== "string" || !text.trim()) {
        throw new Error("The model returned an empty answer");
      }
      return res.json({ response: text.trim() });
    } catch (error) {
      console.error("AI request failed:", error.message);
      return res.status(502).json({ error: "AI service failed. Please try again." });
    }
  });

  // Malformed or oversized JSON ends up here.
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status >= 400 && error.status < 500 ? error.status : 500;
    const message = status === 500 ? "Internal server error" : "Invalid request body";
    return res.status(status).json({ error: message });
  });

  return app;
}
