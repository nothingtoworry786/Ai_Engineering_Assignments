# 06 — AI Shopping Advisor and Market Comparison Agent

A LangChain agent combining store tools (`search_product`, `filter_products`, `check_stock`, bonus `calculate_total`) with Tavily search.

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

The server listens on port 3006 (change with `PORT`).

## Endpoint

`POST /shopping/chat`

| Field | Type | Required |
| --- | --- | --- |
| `prompt` | string | yes |

```bash
curl -X POST http://localhost:3006/shopping/chat -H 'Content-Type: application/json' -d '{"prompt": "Price of MacBook Air?"}'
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
npm run samples -- 06-shopping-advisor
```

Results of the last live run: [sample-responses.md](sample-responses.md). Tool execution log from that run: [tool-logs.txt](tool-logs.txt). The runner pauses 20 seconds between requests to respect free-tier rate limits; change this with `SAMPLE_DELAY_SECONDS`.

## Behaviour notes

- Links not returned by the search are replaced with `[unverified link removed]`.
- If a search returns nothing, the answer says no online prices were verified.

## Files

| File | Purpose |
| --- | --- |
| `src/data.js` | fictional catalogue |
| `src/catalogue.js` | lookup, filter, stock and total logic |
| `src/tools.js` | tool definitions |
| `src/service.js` | instructions, invocation and link check |
| `src/sources.js` | keeps only links the search returned |
| `src/agent.js` | model, tools and agent |
| `src/agentUtils.js` | final answer extraction and tool logs |
| `src/server.js` | starts the server |
| `src/app.js` | the route |
| `src/validate.js` | request validation |
| `src/http.js` | shared status codes and error handling |
| `src/env.js` | environment variables |
