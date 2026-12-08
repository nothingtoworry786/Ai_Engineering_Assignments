# 01 — AI Customer Support Assistant

Drafts customer support replies grounded in company policy, using the native Gemini SDK (`@google/genai`).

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

The server listens on port 3001 (change with `PORT`).

## Endpoint

`POST /support/reply`

| Field | Type | Required |
| --- | --- | --- |
| `customerName` | string | yes |
| `complaint` | string | yes |
| `tone` | `professional`, `friendly` or `apologetic` | yes |

```bash
curl -X POST http://localhost:3001/support/reply -H 'Content-Type: application/json' -d '{"customerName": "Rahul", "complaint": "I received a damaged product yesterday.", "tone": "professional"}'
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
npm run samples -- 01-customer-support
```

Results of the last live run: [sample-responses.md](sample-responses.md). The runner pauses 20 seconds between requests to respect free-tier rate limits; change this with `SAMPLE_DELAY_SECONDS`.

## Files

| File | Purpose |
| --- | --- |
| `src/policies.js` | company policy text |
| `src/messages.js` | instructions and request text |
| `src/model.js` | Gemini client and model call |
| `src/index.js` | starts the server |
| `src/api.js` | the route |
| `src/input.js` | request parsing |
| `src/endpoint.js` | shared status codes and error handling |
| `src/config.js` | environment variables |
