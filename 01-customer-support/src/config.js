import "dotenv/config";

// Stops the process at boot when something is missing instead of failing mid-request.
export function getRequiredEnv(name) {
  const value = process.env[name]?.trim();
  if (!value || value.startsWith("your_")) {
    throw new Error(`${name} is not set. Add it to .env, see .env.example.`);
  }
  return value;
}
