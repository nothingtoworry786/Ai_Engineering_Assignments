# 04 — AI University Helpdesk Agent

A LangChain agent that answers university questions through one custom tool, `get_university_information`.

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

The server listens on port 3004 (change with `PORT`).

## Endpoint

`POST /helpdesk/chat`

| Field | Type | Required |
| --- | --- | --- |
| `prompt` | string | yes |

```bash
curl -X POST http://localhost:3004/helpdesk/chat -H 'Content-Type: application/json' -d '{"prompt": "Can I enter the library at 9 PM?"}'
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
npm run samples -- 04-university-helpdesk
```

Results of the last live run: [sample-responses.md](sample-responses.md). Tool execution log from that run: [tool-logs.txt](tool-logs.txt). The runner pauses 20 seconds between requests to respect free-tier rate limits; change this with `SAMPLE_DELAY_SECONDS`.

## Files

| File | Purpose |
| --- | --- |
| `src/campusData.js` | fictional university data |
| `src/lookup.js` | lookup function and tool |
| `src/helpdeskChat.js` | instructions and invocation |
| `src/helpdeskAgent.js` | model and agent |
| `src/messageUtils.js` | final answer extraction and tool logs |
| `src/index.js` | starts the server |
| `src/route.js` | the route |
| `src/parsePrompt.js` | request validation |
| `src/expressApp.js` | shared status codes and error handling |
| `src/config.js` | environment variables |
