import "dotenv/config";

/** Fail at startup if configuration is missing. Values are never logged. */
export function requireEnv(name) {
  const value = process.env[name]?.trim();
  if (!value || value.startsWith("your_")) {
    throw new Error(`Missing ${name}. Copy .env.example to .env and set it.`);
  }
  return value;
}
