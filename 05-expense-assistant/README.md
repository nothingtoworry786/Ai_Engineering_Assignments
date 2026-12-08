# 05 — AI Smart Expense Assistant

A LangChain agent over four read-only expense tools, plus the bonus `add_expense` tool. All arithmetic is done in JavaScript.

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

The server listens on port 3005 (change with `PORT`).

## Endpoint

`POST /expenses/chat`

| Field | Type | Required |
| --- | --- | --- |
| `prompt` | string | yes |
| `allowExpenseWrite` | boolean, default false (bonus) | no |

```bash
curl -X POST http://localhost:3005/expenses/chat -H 'Content-Type: application/json' -d '{"prompt": "How much have I spent?"}'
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
npm run samples -- 05-expense-assistant
```

Results of the last live run: [sample-responses.md](sample-responses.md). Tool execution log from that run: [tool-logs.txt](tool-logs.txt). The runner pauses 20 seconds between requests to respect free-tier rate limits; change this with `SAMPLE_DELAY_SECONDS`.

## Adding expenses

`add_expense` writes only when the request body has `"allowExpenseWrite": true`, and at most once per request. The check is in code, so the prompt cannot bypass it. Added expenses are held in memory and reset on restart.

## Files

| File | Purpose |
| --- | --- |
| `src/data.js` | starter expenses and budget |
| `src/finance.js` | calculations and the guarded write |
| `src/tools.js` | tool definitions |
| `src/service.js` | instructions and invocation |
| `src/agent.js` | model and agent |
| `src/agentUtils.js` | final answer extraction and tool logs |
| `src/server.js` | starts the server |
| `src/app.js` | the route |
| `src/validate.js` | request validation |
| `src/http.js` | shared status codes and error handling |
| `src/env.js` | environment variables |
