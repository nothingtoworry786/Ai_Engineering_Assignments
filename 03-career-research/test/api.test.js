import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, ToolMessage } from "@langchain/core/messages";
import { createCareerApp, ANALYZE_ROUTE } from "../src/route.js";
import { makeAnalyzer } from "../src/analyze.js";
import { keepRealLinks } from "../src/citations.js";
import { post } from "./helpers.js";

const valid = {
  targetRole: "Backend Developer",
  currentSkills: ["Node.js"],
  experienceLevel: "Fresher",
  location: "India",
};

// Stands in for the agent so no API key or network is needed.
const fakeAgent = (toolContent, answer, status = "success") => ({
  invoke: async () => ({
    messages: [
      new AIMessage({ content: "", tool_calls: [{ id: "1", name: "tavily_search", args: { query: "q" } }] }),
      new ToolMessage({ content: toolContent, tool_call_id: "1", name: "tavily_search", status }),
      new AIMessage(answer),
    ],
  }),
});

const results = JSON.stringify({ results: [{ url: "https://jobs.example.com/a" }] });

test("200 with retrieved sources; an empty skills array is allowed", async () => {
  const app = createCareerApp(makeAnalyzer(fakeAgent(results, "Roadmap https://jobs.example.com/a.")));
  const res = await post(app, ANALYZE_ROUTE, { ...valid, currentSkills: [] });
  assert.equal(res.status, 200);
  assert.equal(res.body.response, "Roadmap https://jobs.example.com/a.");
});

test("400 for invalid input", async () => {
  const app = createCareerApp(async () => assert.fail("must not be called"));
  const bad = [
    { ...valid, targetRole: undefined },
    { ...valid, location: " " },
    { ...valid, experienceLevel: 1 },
    { ...valid, currentSkills: "Node.js" },
    { ...valid, currentSkills: [1] },
  ];
  for (const body of bad) assert.equal((await post(app, ANALYZE_ROUTE, body)).status, 400);
});

test("502 when search fails or returns nothing", async () => {
  for (const agent of [
    fakeAgent("search failed", "Invented answer", "error"),
    fakeAgent(JSON.stringify({ error: "401" }), "Invented answer"),
    { invoke: async () => ({ messages: [new AIMessage("No search done")] }) },
  ]) {
    const res = await post(createCareerApp(makeAnalyzer(agent)), ANALYZE_ROUTE, valid);
    assert.equal(res.status, 502);
  }
});

test("unretrieved links are removed and real ones appended", () => {
  const out = keepRealLinks("See https://fake.example.com/x", new Set(["https://jobs.example.com/a"]));
  assert.doesNotMatch(out, /fake\.example/);
  assert.match(out, /https:\/\/jobs\.example\.com\/a/);
});

test("weeksAvailable defaults to 4 and is validated", async () => {
  const app = createCareerApp(async (profile) => String(profile.weeksAvailable));
  assert.equal((await post(app, ANALYZE_ROUTE, valid)).body.response, "4");
  assert.equal((await post(app, ANALYZE_ROUTE, { ...valid, weeksAvailable: 8 })).body.response, "8");
  for (const weeksAvailable of [0, 2.5, "4", 53]) {
    assert.equal((await post(app, ANALYZE_ROUTE, { ...valid, weeksAvailable })).status, 400);
  }
});
