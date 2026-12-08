import "dotenv/config";

export function requireValue(name) {
  const val = process.env[name]?.trim();
  if (!val || val.startsWith("your_")) {
    throw new Error(`${name} missing. Set it in .env before starting the server.`);
  }
  return val;
}
