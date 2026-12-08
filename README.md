# AI Engineering — Week 1 Assignments

Six independent Express APIs built with the Gemini SDK, LangChain, Tavily and Zod, based on the [assignment briefs](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/tree/master/assignments/week-1).

| # | Assignment | Endpoint | Port | Keys |
| --- | --- | --- | --- | --- |
| [01](01-customer-support/README.md) | AI Customer Support Assistant | `POST /support/reply` | 3001 | Gemini |
| [02](02-interview-evaluator/README.md) | AI Interview Feedback System | `POST /interview/evaluate` | 3002 | Gemini |
| [03](03-career-research/README.md) | AI Career Research Assistant | `POST /career/analyze` | 3003 | Gemini, Tavily |
| [04](04-university-helpdesk/README.md) | AI University Helpdesk Agent | `POST /helpdesk/chat` | 3004 | Gemini |
| [05](05-expense-assistant/README.md) | AI Smart Expense Assistant | `POST /expenses/chat` | 3005 | Gemini |
| [06](06-shopping-advisor/README.md) | AI Shopping Advisor and Market Comparison Agent | `POST /shopping/chat` | 3006 | Gemini, Tavily |

## Quick start

Requires Node.js 20 or later.

```bash
npm run install:all
```

```bash
npm test
```

To run one assignment, create its `.env` file and start it:

```bash
cd 01-customer-support
```

```bash
cp .env.example .env
```

```bash
npm start
```

Each folder's README documents its setup, endpoint and sample requests.

## One set of keys for all six

Instead of editing six files, copy `.env.example` to `.env` here, set your keys, then copy it into every folder (this overwrites their `.env` files):

```bash
for d in 0*/; do cp .env "$d.env"; done
```

## Secrets

Keys are read from each folder's `.env` file, which Git ignores. Only `.env.example` files with placeholders are committed.
