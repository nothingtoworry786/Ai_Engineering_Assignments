// Sends an assignment's sample requests to its running server and saves the results.
// Usage: npm run samples -- 01-customer-support
import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const name = process.argv[2];
if (!name) {
  console.error("Usage: npm run samples -- <assignment-folder>");
  process.exit(1);
}

const folder = new URL(`../${name}/`, import.meta.url);
const { url, requests } = JSON.parse(readFileSync(new URL("samples.json", folder), "utf8"));
let report = `# Sample responses: ${name}\n\nRun on ${new Date().toISOString()}\n`;
let unexpected = 0;

// Pause between requests to stay within free-tier rate limits.
const delaySeconds = Number(process.env.SAMPLE_DELAY_SECONDS ?? 20);

for (const [index, { title, body, expectStatus = 200 }] of requests.entries()) {
  if (index > 0 && expectStatus === 200) await sleep(delaySeconds * 1000);
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (res.status !== expectStatus) unexpected += 1;
  const output = data.response ?? data.error;
  console.log(`\n--- ${title} [HTTP ${res.status}, expected ${expectStatus}]\n${output}`);
  report += `\n## ${title}\n\nRequest:\n\n\`\`\`json\n${JSON.stringify(body, null, 2)}\n\`\`\`\n\nHTTP ${res.status} (expected ${expectStatus}):\n\n\`\`\`text\n${output}\n\`\`\`\n`;
}

writeFileSync(new URL("sample-responses.md", folder), report);
console.log(`\nSaved ${name}/sample-responses.md. Unexpected statuses: ${unexpected}`);
process.exitCode = unexpected ? 1 : 0;
