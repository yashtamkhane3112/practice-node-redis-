# 07 — Order confirmation jobs with BullMQ (BullMQ queue infrastructure)

Reconstructed from video 07, "Your guide to BullMQ Queue infrastructure" (`UHpUq-Mvvkc`).
Despite this folder's name, the queue he actually builds on screen is an **email
queue** — he briefly considers an order-confirmation queue (~09:53) and then names
it `"emails"` instead. Everything below is as typed; nothing was run on screen.

## Concepts

- **Producer / consumer**: the API is the producer — it only enqueues a job and
  replies immediately. A **worker** (consumer) constantly watches its queue and
  picks up jobs as they arrive; no polling/calling code is needed in the API.
- **Queue stores jobs, not heavy data**: a job carries a small payload (here
  `to` + `name`, an ID/pointer would do) — the actual file/email work happens in
  the worker, elsewhere (his video-upload example).
- **Many named queues, many workers**: one `connection` object (host/port) can be
  shared by many queues (`emails`, `orders`, `payments`, …). Scaling = start more
  worker processes on the same queue; BullMQ ensures a job is taken by one worker.
- **Job options he actually sets** (per job, in `emailQueue.add(...)`):
  - `attempts: 3` — retry a failed job up to 3 times total, not a 4th.
  - `backoff: { type: "exponential", delay: 1000 }` — wait before retrying
    (1s base, growing exponentially) instead of hammering the queue.
  - No `delay`, `priority` or `removeOnComplete` is typed anywhere in this video.
- **Worker events**: he registers the two minimum events — `"completed"` and
  `"failed"` — each just logging job id/name/data (plus `err` on failure).

## Files

| File | Role |
| --- | --- |
| `src/queue.js` | Creates the shared Redis `connection` object and `emailQueue = new Queue("emails", { connection })`; exports both. |
| `src/api.js` | Express producer. `POST /welcome-email` enqueues a `send-welcome-email` job. Listens on port 3000. |
| `src/worker.js` | BullMQ `Worker` on queue `"emails"`. Logs `Processing…`, waits 1500ms, logs completion; `completed`/`failed` handlers log again. |
| `package.json` | Scripts + deps as shown on screen (see below). |

## Endpoint / job reference

| Method & path | Body | Enqueues | Response |
| --- | --- | --- | --- |
| `POST /welcome-email` | `{ "to": ..., "name": ... }` (`name` defaults to `"Leaner"` when omitted) | Queue `"emails"`, job name `"send-welcome-email"`, data `{ to: req.body.to, name: req.body.name \|\| "Leaner" }`, options `{ attempts: 3, backoff: { type: "exponential", delay: 1000 } }` | `{ "message": "Welcome email job added to the queue!", "jobId": job.id }` |

Worker log lines (strings exactly as typed):

```
Processing email job... <job.id> <job.name> <job.data>
Email job completed!  <job.id> <job.name> <job.data>
Job completed!        <job.id> <job.name> <job.data>
Job failed!           <job.id> <job.name> <job.data> <err>
```

API startup log: `Server is running on port http://localhost:3000`

## How to run

Redis is expected locally (`docker compose up` is already running in his terminal
tab at ~07:04; `docker-compose.yml` pre-exists in the folder — he does not create
it in this video). He installs with `bun install` (~07:20) and creates the three
files with `touch api.js queue.js worker.js` inside `src/` (~08:00).

Two separate processes, two terminals:

```bash
npm run worker   # node src/worker.js  — consumer, keep running
npm run api      # node src/api.js     — producer on http://localhost:3000
```

(`bun run worker` / `bun run api` work too; `npm install`/`pnpm install` are fine
instead of bun, he says so himself.)

## Test flow

**Not demonstrated on screen.** He types all three files, then scrolls back
through them and browses bullmq.io — he never starts the API/worker or sends a
request in this video. The flow below is therefore *derived* from his code, not
quoted from a terminal:

```bash
curl -X POST http://localhost:3000/welcome-email \
  -H 'Content-Type: application/json' \
  -d '{ "to": "learner@example.com", "name": "Hitesh" }'
# → { "message": "Welcome email job added to the queue!", "jobId": "<id>" }
# worker terminal → Processing email job... / Email job completed! / Job completed!
```

## package.json

Lines 5–14 are exactly as shown on screen (~07:04): scripts
`"api": "node src/api.js"`, `"worker": "node src/worker.js"`; dependencies
`"bullmq": "^5.4.2"`, `"express": "^4.18.3"`, `"ioredis": "^5.4.1"`.
Lines 1–4 were scrolled off-screen in every frame (see uncertain lines).

## BullMQ dashboard / board

**None.** No `@bull-board` (or any dashboard) is installed, typed, or shown.
At the end (~21:30–22:20) he only scrolls bullmq.io "See it in action" snippets:
`queueEvents.on("failed", …)`, a repeatable job (`repeat: { pattern: "* 15 3 * * *" }`),
rate limiting (`limiter: { max: 10, duration: 1000 }`), a retry example
(`attempts: 3, backoff: { type: 'exponential', delay: 1000 }`), and a
`FlowProducer` example — website examples, not project code. He tells viewers to
look up further options (limiters, repeatables, QueueEvents) in the docs as needed.

## Reconstructed / uncertain lines

- **`package.json` lines 1–4 never visible** (~07:04–07:10, editor scrolled to
  line 5 in every frame). `"name"`/`"version": "1.0.0"`/`"private": true` fitted so
  `"scripts"` lands on line 5 exactly as on screen; the real name may carry his
  internal numbering (cf. video 08, whose folder `08-…` has package name `12-…`).
- **`src/queue.js` mixes ESM import with `module.exports`** (~10:28). Kept exactly
  as typed — he narrates that either export style is fine ("use whichever you
  like"). Note: under plain Node ESM this combination will not run; if you run
  with `node`, change the export to `export { emailQueue, connection };`
  (his bun setup tolerates the mix). Not silently "fixed" here.
- **Worker wait expression kept as typed** (~13:12): comma-operator form
  `(await new Promise((resolve) => setTimeout(resolve, 1500)), console.log(...));`
- **`api.js` has no `await` before `emailQueue.add(...)`** — verified in the final
  frame of the file (~20:55). Kept exactly as typed; since `Queue.add()` returns a
  Promise, `job.id` in the response will be `undefined` until you add `await`.
  (He also changed `delay: 5000` → `1000` while typing; final value is `1000`.)
- **`"Leaner"`** is his exact default string (~20:55) — verified by enlarged crop;
  not `"Learner"`.
- Quote style: typed with single quotes, saved through Prettier; reconstruction
  uses the final double-quoted form seen in the last frames of each file.
- An editor/AI-suggested import `./queues/emailQueue.js` briefly appears in
  `api.js` (~18:10) and is corrected by him to `./queue.js` — final form used.
