// Runs one npm command in every assignment folder.
import { execSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const command = process.argv[2];
const root = dirname(dirname(fileURLToPath(import.meta.url)));

for (const name of readdirSync(root).filter((entry) => /^\d\d-/.test(entry))) {
  console.log(`\n=== ${name}: npm ${command}`);
  execSync(`npm ${command}`, { cwd: join(root, name), stdio: "inherit" });
}
