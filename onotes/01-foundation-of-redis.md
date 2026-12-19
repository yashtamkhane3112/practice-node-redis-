# foundation of redis

Please watch 1st video of this playlist: https://www.youtube.com/playlist?list=PLhW3qG5bs-L8n9sXoQb2jQyVZlYqzZP

---

# 01 — What is Redis and why it exists (concepts, no code)

> This file above the `---` line is the exact `readme.md` he creates in this
> folder, typed on screen in video 02 at ~02:20–02:40. Everything below is the
> concept notes extracted from video 01.

**Video 01 contains no code at all** — no editor, no CLI, no `redis-cli`
commands. The whole video is drawn live on an Excalidraw canvas titled
`redis`. There are no commands typed in this video; every label written on
the canvas is captured below with timestamps.

## Warning: Opinions (~02:24–03:05)

- On-screen text (red): `Warning: Opinions`
- Lines between databases are blurring (e.g. Postgres can be made to behave
  like Redis); opinions in this series are his, standard but challengeable,
  because databases evolve fast.

## The grocery-store analogy (~03:09–05:39)

- On-screen labels: `User`, `Store`, `backstore register`
- On-screen text: `What is the price of tea?` (×2), `100,000 ×`
- First visit: store owner goes to the backstore register, looks up the
  price, comes back. Second user asks again — he has forgotten, goes back
  to the register again.
- Multiply that question by 100,000 → put a board up instead:
  on-screen board text: `Teai: 20rs` *(sic — written "Teai", meant "Tea")*
  with label `Redis` under it.
- The board (Redis) answers instantly; it is erasable/re-writable, unlike
  the register (the real DB).

## What Redis is (~05:39–06:51)

- On-screen text:
  ```
  in-memory DB store
  Redis state => RAM => Fast
  ```
- "In-memory DB" = data kept in RAM, so reads are fast vs disk/SSD.
- Redis serves from memory; persistence features only reload state from
  files into memory on restart. Hence many people call it an in-memory
  *store* / hash-map store, not a database.

## The request flow (~06:58–10:50)

- On-screen diagram labels: `user`, `backend Application`,
  `Redis in memory`, `Database / mongo/postgres`, with both network hops
  labelled `latency`.
- Backend checks Redis first; on a hit it responds from Redis.
- `latency` — the line backend→Redis / backend→DB is the network; that
  latency always exists. Inside the same VPC/network it is fast.
- On-screen annotation (~09:44): `some db can store values in memory`
  (e.g. Postgres) — but a DB's memory is limited; Redis is built entirely
  on a memory architecture.
- **Redis is never a replacement for the database.** The DB is the
  permanent source of truth; Redis holds a copy of hot/frequently asked
  records ("hot record").
- Memory hook (~10:52): DB = your notebook, Redis/in-memory = writing it
  on your hand to remember it.

## Why Redis — caching and the bottleneck (~11:18–15:30)

- On-screen diagram: many `User`s → replicated `node server`s → `redis` →
  `mongodb`; annotations `cache hit`, `mass`/`slow`/`fast` paths and:
  ```
  read pressure reduce
  same data, hot data, response fast
  ```
- Cache **miss**: not in Redis → go to DB (slow path) → DB replies to
  Redis → Redis stores it and responds; next time is a hit.
- Cache **hit**: Redis responds immediately (fast path), DB untouched.
- Effect: read pressure on the DB drops; writes still go directly to the
  DB. Redis here is for speeding up reads.
- Live example on screen (~14:52): `Swiggy, zomata` — city menus are
  served from cache (usually Redis or a sibling), not queried from the DB
  every time.

## Use-cases drawn on the canvas (~15:25–21:07)

On-screen headings: `Cache`, `session store`, `OTP Store`,
`rate limiting`, `JOb Queue` *(sic)*.

1. **Cache** — `client <-> redis <-> DB` (diagram as above).
2. **Session store** — `server A` and `server B` both talk to the same
   `redis`; on-screen box: `user 1: active` / `user 2: inactive`. Servers
   ask Redis who is logged in instead of querying the DB repeatedly;
   logout updates both DB and Redis.
3. **OTP store** — `client` → `request OTP` → `redis`; on-screen notes:
   ```
   OTP: 434343
   TTL: 3 min
   ```
   OTPs are stored only in Redis (valid ~3–10 min); if Redis crashes the
   user just requests a new OTP — it is not critical data.
4. **Rate limiting** — `client` → `record` → `redis`; on-screen notes:
   ```
   IP: XXXXXX
   count: 6
   cooldown
   TTL: 10 mins
   ```
   Repeated login/OTP attempts per IP/user are counted in Redis; at the
   limit the record is blocked for a TTL cooldown (10 min on screen) and
   auto-expires — no DB hit needed.
5. **Job queue** — Redis maintains a `List`; one or more `Worker`s pick
   items from the list, process them (e.g. email batches of 10), and mark
   success/failure in the DB. A "worker" is just another backend
   application dedicated to the background job.

## Key-value storage and TTL (~21:14–25:14)

- On-screen heading: `Key value`
- On-screen examples (exact):
  ```
  "product:all" : [ {}, {} ]
  "otp:98989898" : 342324
  "session:abcd123 : "{ userid: 4, role: user } "
  ```
  (The session value is shown as a JSON-ish object with `userid: 4` and
  `role: 'user'`.)
- Keys should be human-readable and collision-free, with a prefix showing
  intent: `product:all`, `product:hot`, `otp:<mobile_number>`,
  `session:<user_id>`.
- TTL = `Time To Live` (on-screen: `TTL time to live`). Timeline drawn:
  `t = 0` → `t = 90s` → `t = 180s`; past the TTL the key is
  `invalid` / `auto delete` (on-screen, red). Example: an OTP valid for
  90 seconds, then invalid/auto-deleted.
- Cache invalidation/expiry happens automatically in Redis.

## Checklist — when Redis fits (~25:16–28:20)

On-screen (red): `IT IS NOT A SOLUTION FOR EVERY PROBLEM`, then:
```
Read pressure
Temp data expire
Shared counter
background jobs
```
- Remove **read pressure** from the app/DB.
- Keep **temporary data that expires** quickly (OTPs, temporary tokens,
  sessions).
- **Shared counter** across all servers (rate-limit counts, page views,
  likes).
- **Background jobs** / queues (emails, notifications, report generation).

## Redis siblings / alternatives (~28:20–29:55, narrated; tabs visible in Chrome)

He does not click through; the open Chrome tabs visible on screen are:
`Redis - The Re...`, `KeyDB - The Fa...`, `DragonflyDB - C...`,
`Valkey`, `memcached - a...`, `Upstash: Server...` and
`smallest unit in ...`. Narrated points:

- **KeyDB** — fully open-source, backed by Snap, faster drop-in
  replacement for Redis.
- **DragonflyDB** — drop-in replacement; used by e.g. Instacart, Meesho.
- **Valkey** — popular fork after "the Redis fiasco"; drop-in, one-click
  switch on AWS etc.
- **Memcached** — older sibling with its own pros/cons.
- **Upstash** — not Redis itself; a platform that provides Redis (and
  other services like QuestDB).
- "Drop-in replacement" = change only the connection/env value, code runs
  unchanged. This series uses core Redis in Docker (next video).
- Redis clients exist for JavaScript, Java, Python, PHP, .NET, Go, etc.

## Reconstructed / uncertain lines

- `Teai: 20rs` (~05:00) — board text as written on canvas; almost
  certainly meant "Tea: 20rs". Kept verbatim above.
- `JOb Queue` heading (~20:40) — capitalisation as drawn.
- `mass`/`slow`/`fast` cache-path annotations (~13:37) are partially
  covered by the Excalidraw toolbar in sampled frames; narrated meaning
  (cache miss = slow DB path, cache hit = fast) is captured above.
- The `session:abcd123` value object (~22:26) is drawn as
  `{ userid: 4, role: user }` with loose quoting; exact braces/quotes are
  hand-drawn and approximate.
