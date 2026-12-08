# 02 — AI Interview Feedback System

Scores a technical interview answer and suggests improvements, using LangChain `llm.invoke()`. No agent.

## Setup

Requires Node.js 20 or later. Run these inside this folder.

```bash
npm install
```

```bash
cp .env.example .env
```

Set `GEMINI_API_KEY` ([Google AI Studio](https://aistudio.google.com/apikey)) in `.env`. `GEMINI_MODEL` must be a model your key can use.

## Run

```bash
npm start
```

The server listens on port 3002 (change with `PORT`).

## Endpoint

`POST /interview/evaluate`

| Field | Type | Required |
| --- | --- | --- |
| `topic` | string | yes |
| `difficulty` | string | yes |
| `question` | string | yes |
| `candidateAnswer` | string | yes |
| `referenceAnswer` | string (bonus) | no |

```bash
curl -X POST http://localhost:3002/interview/evaluate -H 'Content-Type: application/json' -d '{"topic": "JavaScript", "difficulty": "beginner", "question": "What is a closure in JavaScript?", "candidateAnswer": "A closure is a function that keeps access to variables from its lexical scope, even after the outer function has returned."}'
```

| Status | Body | When |
| --- | --- | --- |
| 200 | `{"response": "..."}` | success |
| 400 | `{"error": "..."}` | invalid input; the model is not called |
| 502 | `{"error": "..."}` | the AI service failed or returned nothing |

## Test

Automated tests need no API keys and make no network calls to AI services:

```bash
npm test
```

Live sample requests ([samples.json](samples.json)): with the server running, run this from the repository root. It saves `sample-responses.md` in this folder.

```bash
npm run samples -- 02-interview-evaluator
```

Results of the last live run: [sample-responses.md](sample-responses.md). The runner pauses 20 seconds between requests to respect free-tier rate limits; change this with `SAMPLE_DELAY_SECONDS`.

## Files

| File | Purpose |
| --- | --- |
| `src/template.js` | rubric and messages |
| `src/evaluator.js` | LangChain model and invoke |
| `src/index.js` | starts the server |
| `src/routes.js` | the route |
| `src/validation.js` | request validation |
| `src/respond.js` | shared status codes and error handling |
| `src/settings.js` | environment variables |
