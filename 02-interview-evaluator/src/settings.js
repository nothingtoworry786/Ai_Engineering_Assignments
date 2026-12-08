import "dotenv/config";

export function envOrThrow(name) {
  const raw = process.env[name]?.trim();
  if (!raw || raw.startsWith("your_")) {
    throw new Error(`Missing ${name} in .env (copy .env.example first).`);
  }
  return raw;
}
