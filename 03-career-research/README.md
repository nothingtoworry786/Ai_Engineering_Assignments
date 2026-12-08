# 03 — AI Career Research Assistant

A LangChain agent that researches job requirements with Tavily and builds a learning roadmap.

## Setup

Requires Node.js 20 or later. Run these inside this folder.

```bash
npm install
```

```bash
cp .env.example .env
```

Set `GEMINI_API_KEY` ([Google AI Studio](https://aistudio.google.com/apikey)) and `TAVILY_API_KEY` ([Tavily](https://app.tavily.com)) in `.env`. `GEMINI_MODEL` must be a model your key can use.

## Run

```bash
npm start
```

The server listens on port 3003 (change with `PORT`).

## Endpoint

`POST /career/analyze`

| Field | Type | Required |
| --- | --- | --- |
| `targetRole` | string | yes |
| `currentSkills` | array of strings, may be empty | yes |
| `experienceLevel` | string | yes |
| `location` | string | yes |
| `weeksAvailable` | whole number 1-52, default 4 (bonus) | no |

```bash
curl -X POST http://localhost:3003/career/analyze -H 'Content-Type: application/json' -d '{"targetRole": "Backend Developer", "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"], "experienceLevel": "Fresher", "location": "India"}'
```

| Status | Body | When |
| --- | --- | --- |
| 200 | `{"response": "..."}` | success |
| 400 | `{"error": "..."}` | invalid input; the model is not called |
| 502 | `{"error": "..."}` | the AI service failed, returned nothing, or took over 90 seconds |

## Test

Automated tests need no API keys and make no network calls to AI services:

```bash
npm test
```

Live sample requests ([samples.json](samples.json)): with the server running, run this from the repository root. It saves `sample-responses.md` in this folder.

```bash
npm run samples -- 03-career-research
```

Results of the last live run: [sample-responses.md](sample-responses.md). Tool execution log from that run: [tool-logs.txt](tool-logs.txt). The runner pauses 20 seconds between requests to respect free-tier rate limits; change this with `SAMPLE_DELAY_SECONDS`.

## Behaviour notes

- If no search returns results, the endpoint answers 502 instead of an unsupported roadmap.
- Links not returned by the search are replaced with `[unverified link removed]`. This checks that a link was retrieved, not that it supports the claim.

## Files

| File | Purpose |
| --- | --- |
| `src/careerAgent.js` | model, Tavily tool and agent |
| `src/analyze.js` | instructions, invocation and evidence check |
| `src/citations.js` | keeps only links the search returned |
| `src/runHelpers.js` | final answer extraction and tool logs |
| `src/index.js` | starts the server |
| `src/route.js` | the route |
| `src/validateRequest.js` | request validation |
| `src/web.js` | shared status codes and error handling |
| `src/setup.js` | environment variables |
