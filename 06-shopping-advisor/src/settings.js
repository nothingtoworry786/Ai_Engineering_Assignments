import "dotenv/config";

export function requireValue(name) {
  const val = process.env[name]?.trim();
  if (!val || val.startsWith("your_")) {
    throw new Error(`${name} is empty. Copy .env.example to .env and fill it in.`);
  }
  return val;
}
