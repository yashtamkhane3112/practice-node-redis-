# 06 — Email queue with Redis Lists

Reconstructed from video 06 ("Email queue with redis lists", `r005ciJ55DY`).
Single file project: `src/index.js` (plus `package.json` shown on screen). There is **no
separate worker file/process** — producer and consumer are two endpoints in the same
Express app; the "worker" is simulated by hitting the consume endpoint.

## Purpose

Implement a job queue the raw way using a Redis **List**: pushing jobs in from one end and
popping them out from the other, so the internals (and the failure modes) are visible before
reaching for a queue library built on top (~00:10–00:50).

Queue discipline he sets (~02:25–02:40, whiteboard ~01:30–02:30): *"Entries will always be
from the left, and pops will always be from the right"* — i.e. **`LPUSH` in, `RPOP` out**,
which yields FIFO (first job pushed is first consumed).

## Files

```
06-email-queue-with-redis-lists/
├── package.json      # shown on screen (~02:50)
└── src/
    └── index.js      # the whole app: producer + consumer + listen (~03:00–07:40)
```

Also visible in his explorer: `bun.lock`, `docker-compose.yml` (contents never shown — not
reconstructed), `node_modules/`.

## Setup code (as typed)

```js
import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const QUEUE_KEY = "queue:emails";
```

Queue key is exactly **`queue:emails`** (constant `QUEUE_KEY`, ~03:35–03:55; he notes
`queue:email`-style names are standard practice).

## Endpoints

| Method | Route | Body / params | Redis command | Response |
|---|---|---|---|---|
| POST | `/emails` | JSON `{ to, subject?, body? }` | `LPUSH queue:emails JSON.stringify(job)` | `{ queued: true, job }` |
| GET | `/emails/prcess-one` | — (triggers one consume step) | `RPOP queue:emails`, then `JSON.parse(rawJob)` | `{ message: "Email sent", job }`, or `{ message: "No jobs in the queue" }` if empty |

⚠️ The consume route is typed **`/emails/prcess-one`** (missing an "o") and that exact
spelling is what he uses in the API client too — preserved faithfully here. Typing the
correctly-spelled `/emails/process-one` would 404 against this code.

### Producer — `POST /emails` (~04:00–06:00)

A queued item is called a **job**. The job object and push:

```js
const job = {
  to: req.body.to,
  subject: req.body.subject || "No subject",
  body: req.body.body || "No content",
  createdAt: new Date().toISOString(),
};

await redis.lpush(QUEUE_KEY, JSON.stringify(job));
res.json({ queued: true, job });
```

Notes from the video: `createdAt` is kept *"so that you know when the job entered the
queue"* (~04:59–05:10). He first typed `rpush`, then corrected it to **`lpush`** to match
his push-left/pop-right standard (~05:15–05:35: *"We should not use Rpush… stick with
that"*). Jobs are stored as JSON strings (`JSON.stringify`) — *"in most places, you will
use stringify"*.

### Consumer / worker — `GET /emails/prcess-one` (~06:05–07:35)

```js
const rawJob = await redis.rpop(QUEUE_KEY);
if (!rawJob) {
  return res.json({ message: "No jobs in the queue" });
}

const job = JSON.parse(rawJob);
// Simulate email sending
res.json({ message: "Email sent", job });
```

- Exact command: **`RPOP`** (non-blocking — not `BRPOP`; there is no blocking loop, no
  timer, no background worker). Processing is manual, one job per request: *"I will
  process one at a time"* (~06:25–06:35).
- The raw value popped is a string, so the first step is `JSON.parse` (~06:40–07:15).
- There is **no real send function**: after parsing, a `// Simulate email sending` comment
  stands in for sending, and the handler simply responds `{ message: "Email sent", job }`
  (~07:20–07:35). No `console.log` of the send either.

### Mentioned but NOT implemented

≈06:10–06:25 he mentions people also add a `GET /emails/queue-length` endpoint *"to know
what the queue status is"* and explicitly says *"We will ignore that endpoint for now."*
He briefly typed the route header, then replaced it with the process-one handler — it is
**not** in the final file (verified in the final scroll-back ~12:00), so it is not included
in `src/index.js`.

Server: `app.listen(3000, …)` logging `"Server is running on port http://localhost:3000"`.

## Queue flow

```
POST /emails  ── LPUSH queue:emails JSON.stringify(job) ──▶  [ Redis List "queue:emails" ]
                                                                      │
GET /emails/prcess-one ── RPOP queue:emails ──▶ JSON.parse ──▶ simulate send ──▶ { message: "Email sent", job }
```

1. **Producer** builds the job (`to`, `subject`/`"No subject"`, `body`/`"No content"`,
   `createdAt`) and `LPUSH`es its JSON string onto the left of the list.
2. **List** holds the stringified jobs in push order.
3. **Worker step** (`RPOP` from the right = oldest job first, FIFO) parses the job,
   "sends" it (simulated), and returns it in the response.

## Drawbacks he discusses (~11:15–12:35)

1. **Job loss** — `RPOP` removes the job from the list the moment it is picked up. If the
   server crashes or the send fails after that, the job is gone; nobody can recover/retry
   it (~11:28–11:48).
2. **No retry mechanism** — there is no system for retrying a failed job (~11:48–11:56).
3. **No parallel/background workers** — as built, consumption is a manual one-at-a-time
   process tied to requests; there are no background workers running in parallel
   (~11:56–12:20).

His conclusion (~12:20–12:35): libraries built on Redis lists exist precisely to fix these;
he promises to cover them later. Closing exercise for viewers: is there also `RPUSH` /
`LPOP`, and can a queue be built the other way round? (~12:35–12:52)

## Test requests shown in his API client (RequestKit, ~08:10–11:15)

First attempt failed with a JSON parse error because the client body was typed without
quotes (`to: hitesh@hitesh.ai, …`); he added double quotes to every key/value and re-sent
(~09:35–10:10).

```http
POST http://localhost:3000/emails
Content-Type: application/json

{
  "to": "hitesh@hitesh.ai",
  "subject": "redis practice",
  "body": "Welcome to the playlist"
}
```

→ `200 OK` (~10:20):

```json
{
  "queued": true,
  "job": {
    "to": "hitesh@hitesh.ai",
    "subject": "redis practice",
    "body": "Welcome to the playlist",
    "createdAt": "2026-04-30T18:37:29.255Z"
  }
}
```

(`createdAt` is generated server-side per request; the client does not send it.)

```http
GET http://localhost:3000/emails/prcess-one
```

→ `200 OK` (~11:05) — `{ "message": "Email sent", "job": { "to": "hitesh@hitesh.ai",
"subject": "redis practice", "body": "Welcome to the playlist", "createdAt":
"2026-04-30T18:34:49.579Z" } }` (the `message` line is just above the visible response
pane in the frame; the job fields are visible, and the message string is certain from the
code). He notes the route typo in the client himself ("…oh, I have a typo here too", ~10:50).

Terminal: `bun install` first, then `npm run dev` → `Server is running on port
http://localhost:3000`.

## Run

```bash
# Redis must be listening on localhost:6379 (or set REDIS_URL)
npm install        # he used `bun install`
npm run dev        # node src/index.js → "Server is running on port http://localhost:3000"

# enqueue a job
curl -X POST http://localhost:3000/emails -H "Content-Type: application/json" \
  -d '{"to":"hitesh@hitesh.ai","subject":"redis practice","body":"Welcome to the playlist"}'

# consume/process one job
curl http://localhost:3000/emails/prcess-one
```

## Reconstructed / uncertain lines

- **Quote style (~03:00–12:55):** typed with single quotes, Prettier-reformatted to double
  quotes in later frames (final scroll-back shows `"queue:emails"`, `"/emails"`, …).
  Reconstructed with the final on-screen style; semantics unchanged.
- **`GET /emails/queue-length` (~06:10–06:25):** mentioned and its route header briefly
  typed, then deleted in favor of `/emails/prcess-one`; confirmed absent from the final
  file. Excluded — no `LLEN` code was ever shown, so none is invented here.
- All other lines (imports, client, `QUEUE_KEY`, both handlers including defaults and the
  `// Simulate email sending` comment, listen/port/log) are read directly from full-screen
  editor frames; the test response `job` values are read from the API-client frames.
