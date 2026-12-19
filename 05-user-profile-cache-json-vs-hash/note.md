# 05 — User profile in Redis: JSON string vs HASH

Reconstructed from video 05 ("User profile in Redis JSON vs HASH", `MFnK1PRABDU`).
Single file project: `src/index.js` (plus `package.json` shown on screen). No Mongoose/DB
file, no separate JSON/HASH files — both approaches live in the same app, distinguished by
endpoint suffix (`/json` vs `/hash`) and by Redis key suffix (`:json` vs `:hash`).

## Purpose

Show the two ways to cache a user-profile object in Redis:

1. **JSON approach** — `JSON.stringify(req.body)` into a plain string key with `SET`
   (the default/first instinct most people reach for).
2. **HASH approach** — pass the object itself to `HSET` and read it back whole with
   `HGETALL`, with no stringify/parse step.

His framing (whiteboard, ~01:50–03:00): *"Set → store single variable, hset → store
object, hgetall → like getting entire object."* And (~06:30–07:40): storing a profile as a
plain string is the common default, but such data is normally kept in a hash *"because you
have an object, and you can manipulate it."*

## Files

```
05-user-profile-cache-json-vs-hash/
├── package.json      # shown on screen (~03:20)
└── src/
    └── index.js      # the whole app (~04:10–10:40)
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
```

Server: `app.listen(3000, …)` logging `"Server is running on port http://localhost:3000"`.
No expiry/TTL is set anywhere in this project.

## Endpoints

| Method | Route | Body / params | Redis command | Key pattern | Response |
|---|---|---|---|---|---|
| POST | `/user/:id/json` | JSON body = profile object | `SET key JSON.stringify(req.body)` | ``user:${id}:json`` | `{ savedAs: "json" }` |
| GET | `/user/:id/json` | `:id` param | `GET key`, then `JSON.parse(raw)` | ``user:${id}:json`` | `{ user: <parsed object> }` or `{ user: null }` if missing |
| POST | `/user/:id/hash` | JSON body = profile object (passed as-is, no stringify) | `HSET key req.body` | ``user:${id}:hash`` | `{ savedAs: "hash" }` |
| GET | `/user/:id/hash` | `:id` param | `HGETALL key` | ``user:${id}:hash`` | `{ user: <hash object> }` returned directly |

There is **no separate PUT/PATCH update endpoint** — updating is implicit: re-POSTing to
either endpoint overwrites, and for HASH a POST with fewer fields updates just those fields
(this is the advantage he discusses; see below).

Exact handler bodies:

```js
app.post("/user/:id/json", async (req, res) => {
  await redis.set(`user:${req.params.id}:json`, JSON.stringify(req.body));
  res.json({ savedAs: "json" });
});

app.get("/user/:id/json", async (req, res) => {
  const raw = await redis.get(`user:${req.params.id}:json`);
  res.json({ user: raw ? JSON.parse(raw) : null });
});

app.post("/user/:id/hash", async (req, res) => {
  await redis.hset(`user:${req.params.id}:hash`, req.body);
  res.json({ savedAs: "hash" });
});

app.get("/user/:id/hash", async (req, res) => {
  const user = await redis.hgetall(`user:${req.params.id}:hash`);
  res.json({ user });
});
```

## JSON string vs HASH — his comparison (as stated in the video)

**JSON string (`SET`/`GET`):**
- Simplest/default approach; *"you can only store strings"*, so the body must be
  `JSON.stringify`-ed on the way in and `JSON.parse`-d on the way out — *"you had to do a
  little extra coding"* (~13:30–13:45).
- An update does not edit the stored value: `SET` on the same key *"completely deletes /
  replaces"* the old string — *"you don't edit strings… you just replace it, give a
  completely new string"* (~13:45–14:05). Changing one field means re-serializing the
  whole object.

**HASH (`HSET`/`HGETALL`):**
- The object is stored natively field-by-field: `redis.hset(key, req.body)` with no
  stringify, and `redis.hgetall(key)` gives the entire object back *"directly… I didn't do
  anything to him"* — no parse step (~14:30–14:50).
- Because fields are individually addressable, you **can update a single field**, and can
  increment/decrement fields within the hash (~15:44–15:54: *"you can update a single
  field. You can also increment and decrement it several times within it"*).
- Other hash commands he names at the end (~15:00–15:35, also on his whiteboard:
  `hset / hget / hdel / hexists`) — **mentioned only, not implemented**:
  `HGET` (single field — *"you'll mostly use HGETALL"*), `HDEL` (delete a field),
  `HEXISTS` (checks whether a field exists in memory).

**Bottom line (~14:05–14:30, ~15:40–15:55):** the API-visible data is identical either way
— *"when you go and get it… you won't see any difference. It's exactly the same data. But
the difference is what your behind-the-scenes architecture is."* His recommendation for
profile-like object data: store it in a **hash**, for the single-field-update advantage.

## Test requests shown in his API client (RequestKit, ~11:30–14:30)

```http
POST http://localhost:3000/user/123/json
Content-Type: application/json

{
  "name": "hitesh",
  "email": "hitesh@hitesh.ai",
  "phone": "989898"
}
```

→ `200 OK` — `{ "savedAs": "json" }` (his first send errored on unquoted JSON keys in the
client; he fixed the quotes and re-sent — ~12:57–13:15).

```http
GET http://localhost:3000/user/123/json
```

→ `200 OK` (~13:18–13:30):

```json
{ "user": { "name": "hitesh", "email": "hitesh@hitesh.ai", "phone": "989898" } }
```

The same body was then POSTed to `/user/123/hash` and read back from `/user/123/hash`;
per his narration (~14:07–14:30) the data returned was *"exactly the same"*, now stored in
hash format. (The hash client response itself is not clearly framed on screen — see
"Reconstructed / uncertain lines".)

Terminal notes from the demo: `bun i` installed `express@4.22.1` + `ioredis@5.10.1`
(79 packages); first `npm run dev` hit `EADDRINUSE :::3000` because an earlier server was
still running — he stopped it and restarted.

## Run

```bash
# Redis must be listening on localhost:6379 (or set REDIS_URL)
npm install        # he used `bun i`
npm run dev        # node src/index.js → "Server is running on port http://localhost:3000"
```

## Reconstructed / uncertain lines

- **Quote style / formatting (~04:10–16:00):** lines were typed with single quotes, then
  Prettier reformatted the file to double quotes in later frames (e.g. final scroll-back
  ~13:45). Reconstructed with the final on-screen double-quote style; semantics unchanged.
- **HASH demo responses (~14:07–14:30):** he states he POSTed the same body to the hash
  endpoint and got identical data back, but the RequestKit response pane for the hash calls
  is not clearly visible in any sampled frame. The `{ savedAs: "hash" }` / `{ user }`
  responses above are taken from the code he typed (certain), not from a captured response.
- Everything else (imports, client line, all four handlers, key patterns, listen/port/log)
  is read directly from full-screen editor frames.
