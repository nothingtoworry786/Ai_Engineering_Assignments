import "dotenv/config";

export function requireValue(name) {
  const val = process.env[name]?.trim();
  if (!val || val.startsWith("your_")) {
    throw new Error(`${name} is empty. Put it in .env (see .env.example).`);
  }
  return val;
}
