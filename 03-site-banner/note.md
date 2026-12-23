# 03 — Site banner APIs with Redis

Source video: **"Site banner APIs with Redis"** (kYeDJhA4XIw), Redis playlist.

## What this project does

A minimal Express API that stores a single site-wide banner message ("hello bar") in Redis instead of a database. Banners are served on every page reload, so reading them from Redis avoids hammering the DB; an admin-style endpoint sets/updates the message. All logic lives in one file, `src/index.js`, with no database — Redis only (`express` + `ioredis`, no mongoose).

The key name is held in a constant, `BANNER_KEY = "app:banner"` (colon-namespaced style he describes around the 05:00 mark). Note he first typed `"site_banner"` and then changed the value mid-typing to `"app:banner"` — the version below is the final one shown running.

## Endpoints

| Method | Route | Body / params | Redis command | Response |
|---|---|---|---|---|
| POST | `/banner` | JSON `{ "message": "..." }` (optional; defaults to `"Welcome to redis!"`) | `redis.set(BANNER_KEY, ...)` | `{ "success": true }` |
| GET | `/banner` | — | `redis.get(BANNER_KEY)` | `{ "message": <string \| null> }` |
| DELETE | `/banner` | — | `redis.del(BANNER_KEY)` | `{ "success": true }` |
| GET | `/banner/exists` | — | `redis.exists(BANNER_KEY)` | `{ "exists": true \| false }` (via `Boolean(...)`) |

Server: `app.listen(3000, ...)` → logs `Server running on http://localhost:3000`. Redis URL: `process.env.REDIS_URL || "redis://localhost:6379"`.

## How he tested it (RequestKit, around 11:30–13:30)

Exact requests/responses shown on screen:

```http
POST http://localhost:3000/banner
{ "message": "Welcome to redis playlist" }

→ 200 OK
{ "success": true }
```

```http
GET http://localhost:3000/banner

→ 200 OK
{ "message": "Welcome to redis playlist" }
```

```http
GET http://localhost:3000/banner/exists

→ 200 OK
{ "exists": true }
```

```http
DELETE http://localhost:3000/banner

→ 200 OK
{ "success": true }
```

He also leaves an assignment: return `redis.exists` raw (without `Boolean(...)`) and observe it sends back `1` / `0` instead of `true` / `false`.

## Commands / concepts taught

- `SET key value` — store the banner (`await redis.set(...)`).
- `GET key` — read it back; returns `null` when the key is absent (he deliberately removed a `|| "Welcome…"` fallback from the GET handler so a missing banner reads as `null`).
- `DEL key` — remove it.
- `EXISTS key` — check presence; returns `1`/`0`, converted with `Boolean(...)` for the JSON response (he mentions the `!!value` shortcut but prefers the more readable `Boolean(...)`).
- Key naming: keep key strings in a `const` (constants/enum-style file in bigger apps) and namespace them, e.g. `app:banner`.
- Pattern: check `EXISTS` first, then `GET` — or on miss, fall back to the DB. Redis is a cache layer in front of the DB, not a replacement for updates (banner edits still originate from the DB/admin panel).

## Run instructions

Prerequisite: Redis running locally (in the series: `docker compose` from video 02, Redis on `localhost:6379`), or set `REDIS_URL`.

```bash
npm install   # he used bun install; either works
npm run dev   # node src/index.js → Server running on http://localhost:3000
```

`package.json` is reproduced exactly as shown (including `"type": "module"` which he adds around 03:11):

```json
{
  "name": "03-site-banner",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node src/index.js"
  },
  "dependencies": {
    "express": "^4.18.3",
    "ioredis": "^5.4.1"
  }
}
```

## Reconstructed / uncertain lines

None in the final file — every line above was read from the final on-screen editor (final scroll frame ~13:32, i.e. frame `f_0080`). Transient mid-typing states that were changed before running, for the record:

- `import Redis from "redis"` (AI suggestion) → fixed to `"ioredis"` after the first `npm run dev` failed (~11:14). The file above uses the fixed import.
- `BANNER_KEY = "site_banner"` → changed to `"app:banner"` (~05:09).
- `res.send({ success: true })` → changed to `res.json({ success: true })`.
- GET handler briefly had `|| "Welcome to redis!"` → deleted (~07:20).
- A `const PORT = process.env.PORT || 3000;` suggestion appeared and was deleted; final code hardcodes `app.listen(3000, ...)` as in the video.

Video timestamp = frame time; transcript timestamps in `[mm:ss]` format of the video.
