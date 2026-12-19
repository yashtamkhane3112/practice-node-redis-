# 08 — Live admin notification pub/sub (Redis Pub/Sub)

Reconstructed from video 08, "Build a pub sub with Redis" (`0Y6PbN4NEz0`).
The channel is literally named **`"notifications"`** (not `admin-notifications`);
"admin notification" is only this folder's theme. Nothing is run on screen.

## Concepts

- **Publish / subscribe**: a publisher sends a message to a named **channel** in
  Redis; every subscriber *currently connected* to that channel receives it
  instantly. Subscribers can be many and independent (his diagram: Subscriber A
  and B "active", Subscriber C "not connected").
- **Fire-and-forget, no persistence**: a message published while a subscriber is
  offline is simply missed by it — unlike the BullMQ queue in video 07, there is
  no stored backlog to consume later.
- **Many channels, selective subscriptions**: channels are just names —
  `order`, `notification`, `email`, `payment`, … A subscriber subscribes to the
  channel(s) it needs; processes can be split per channel.
- **Separate processes**: the API (publisher) and the subscriber are two
  standalone files/processes run separately (his package.json scripts). Each file
  creates its own Redis client — `publisher` in `api.js`, `subscriber` in
  `subscriber.js`; there is no shared redis module. The subscriber must be
  running *before* messages are published to receive them.
- Messages are small: he publishes `JSON.stringify(payload)` and the subscriber
  does `JSON.parse(message)` before logging.

## Files

| File | Role |
| --- | --- |
| `src/api.js` | Express app + `publisher` Redis client (`new Redis(process.env.REDIS_URL \|\| "redis://localhost:6379")`). `POST notifications` publishes to channel `"notifications"`. Port 3000. |
| `src/subscriber.js` | Its own Redis client (`subscriber`), `subscribe("notifications", …)` with error log / `"Subscribed successfully!"`, then `on("message", …)` logs `Recevied on <channel> : <parsed message>`. |
| `package.json` | Exactly as shown on screen (see below). |

## Endpoint / channel reference

| Method & path (as typed) | Body | Publishes to channel `"notifications"` | Response |
| --- | --- | --- | --- |
| `POST` `"notifications"` — **no leading slash as typed** (~11:34; verified with Express 4: this returns `404 Cannot POST /notifications` — see uncertain lines) | `{ "title": ... }` (optional; defaults to `"Default Title"`) | `JSON.stringify({ title: req.body.title \|\| "Default Title", createdAt: new Date().toISOString() })`; result stored in `receivers` | `{ "message": "Notification sent to <receivers> subscribers" }` (template literal; `receivers` is the count returned by `publish`) |

Startup logs:

```
API server is running on port http://localhost:3000        (api.js)
Subscribed successfully!                                    (subscriber.js)
Recevied on  notifications : { title: ..., createdAt: ... } (when a message arrives; "Recevied" sic)
Failed to subscribe: %s <err.message>                       (subscriber.js, on subscribe error)
```

## How to run

Redis locally (`redis://localhost:6379`, or set `REDIS_URL`). Install is shown
on screen with bun (~06:50): `bun install v1.2.21`, `+ express@4.22.2`,
`+ ioredis@5.10.1`, `78 packages installed [821.00ms]` — while the pinned ranges
in package.json are `^4.18.3` / `^5.4.1`.

Two **separate** processes in two terminals (start the subscriber first):

```bash
npm run subscriber   # node src/subscriber.js — listens on channel "notifications"
npm run api          # node src/api.js        — publisher HTTP API on port 3000
```

## Test flow

**Not demonstrated on screen.** He types both files, explicitly waves off running
them (~13:18–13:45, "should we run it…?"), and returns to his Excalidraw diagram.
The flow below is *derived* from his code/log strings, not quoted from a run:

```bash
# terminal 1: npm run subscriber   →  Subscribed successfully!
# terminal 2: npm run api          →  API server is running on port http://localhost:3000
curl -X POST http://localhost:3000/notifications \
  -H 'Content-Type: application/json' -d '{ "title": "Deployment done" }'
# → { "message": "Notification sent to 1 subscribers" }
# subscriber terminal → Recevied on  notifications : { title: 'Deployment done', createdAt: '<ISO timestamp>' }
```

Omitting `title` publishes `"Default Title"`. Publishing with no subscriber
running returns `Notification sent to 0 subscribers` and the message is lost.

## package.json

Shown in full on screen (~06:45); reproduced exactly, including the internal
name `"12-live-admin-notifications-pubsub"` (this reconstruction folder is
`08-…`; his own numbering differs) and scripts
`"api": "node src/api.js"`, `"subscriber": "node src/subscriber.js"`;
dependencies `"express": "^4.18.3"`, `"ioredis": "^5.4.1"`.

## Reconstructed / uncertain lines

- **Route string has no leading slash**: `app.post("notifications", …)` kept
  exactly as typed (~11:34, visible in final frames). Verified locally against
  Express 4: `POST /notifications` → `404 Cannot POST /notifications` with the
  route exactly as typed — add the `/` (`app.post("/notifications", …)`) to
  actually receive requests. Flagged here rather than silently changed.
- **`"Recevied on "`** spelling kept as typed (~09:44; also in the final frame).
- His first message-handler draft — a template literal
  `` `Received message from ${channel}: ${message}` `` (~08:57) — is replaced by
  him with the `JSON.parse(message)` version above; the parse version is final.
- Quote style: typed single-quoted, Prettier-resaved double-quoted; reconstruction
  uses the final form from the last frames of each file.
- The two Redis clients are deliberately duplicated per file, as typed — no
  shared `redis.js` exists in this video (contrast video 07's `queue.js`).
