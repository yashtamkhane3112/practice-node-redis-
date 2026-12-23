# 04 — Login OTP with TTL (Redis)

Source video: **"Building a OTP verification with Redis"** (MlxmA5_cc_Y), Redis playlist.

## What this project does

A minimal login-by-OTP flow backed entirely by Redis expiry (TTL — time to live). `POST /otp` generates a random 6-digit OTP and stores it under a per-phone key with a **30-second** expiry; `POST /otp/verify` checks the submitted code, deleting it on success so it can't be replayed; `GET /otp/:phone/ttl` exposes the remaining TTL for debugging. Everything is in one file, `src/index.js` — no separate api/worker files are created in this video.

Key helper (used everywhere so key construction is consistent, ~04:17):

```js
function otpKey(phone) {
  return `otp:${phone}`;
}
```

OTP generation (~06:14): `Math.floor(100000 + Math.random() * 900000).toString()` — always a 6-digit string. Storage (~07:51): `redis.set(otpKey(phone), otp, "EX", 30)` (he first typed `300` // 5 minutes, then changed it to `30` seconds so the demo expiry is visible; the comment in the final file reads `// OTP valid for 30 seconds`).

Server: `app.listen(3000, ...)` → logs `Server running on port http://localhost:3000`. Redis URL: `process.env.REDIS_URL || "redis://localhost:6379"`.

## Endpoints

| Method | Route | Body / params | Redis command | Response |
|---|---|---|---|---|
| POST | `/otp` | JSON `{ "phone": "..." }` | `redis.set(otpKey(phone), otp, "EX", 30)` | `{ "message": "OTP sent", "otp": "<6-digit>" }` (in a real app the OTP goes out via SMS — Twilio/Message91 etc. — instead of the response) |
| POST | `/otp/verify` | JSON `{ "phone": "...", "otp": "..." }` (send `otp` as a **string**; comparison is strict `!==`) | `redis.get(otpKey(phone))`, then `redis.del(otpKey(phone))` on match | success: `{ "message": "OTP verified successfully" }`; expired/missing: `400 { "message": "OTP expired or not found" }`; mismatch: `400 { "message": "Invalid OTP" }` |
| GET | `/otp/:phone/ttl` | URL param `phone` | `redis.ttl(otpKey(req.params.phone))` | `{ "ttl": <seconds> }`, or `{ "ttl": -2 }` once the key has expired |

## How he tested it (RequestKit, "OTP" collection, ~13:40–18:07)

Exact requests/responses shown on screen:

```http
POST http://localhost:3000/otp
{ "phone": "989898" }

→ 200 OK
{ "message": "OTP sent", "otp": "<6-digit code>" }
```

```http
GET http://localhost:3000/otp/989898/ttl

→ 200 OK  (a few seconds after sending)
{ "ttl": 25 }

→ again a few seconds later { "ttl": 20 } … { "ttl": 13 } …
→ after the 30s expiry:
{ "ttl": -2 }
```

```http
POST http://localhost:3000/otp/verify
{ "phone": "989898", "otp": "350440" }   ← the code from the fresh POST /otp

→ 200 OK
{ "message": "OTP verified successfully" }
```

Verifying after waiting past 30s returned `400 { "message": "OTP expired or not found" }` (his narration at ~17:46). The wrong-code branch (`400 Invalid OTP`) is in the code but not demoed on screen.

## Commands / concepts taught

- `SET key value EX seconds` — set value **with expiry** in one call (`redis.set(key, otp, "EX", 30)`). Without `EX`, the key would persist forever in this project.
- `GET key` — fetch the saved OTP; `null` means missing/expired, which is how expiry surfaces in the verify flow.
- `DEL key` — delete after successful verification (one-time use).
- `TTL key` — remaining seconds for a key; returns `-2` when the key does not exist (he calls this out at ~12:49/17:19 — useful for validation/debugging). Redis stores expiry as key metadata alongside the value.
- Value ≠ single scalar: he stresses around 00:26 that in production the value is often a JSON object with metadata. Discussed at ~18:27 (whiteboard, **not implemented**) — a production-grade OTP record:

  ```json
  {
    "otp": "483921",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "<timestamp>",
    "lastAttemptAt": "<timestamp>",
    "blockedUntil": "<timestamp> // optional"
  }
  ```

  i.e. track attempts/lockout and creation time for debugging; likewise store debug info wherever the DB is the source of truth, keeping only the time-bound secret in Redis.
- No phone validation in this demo (assumed validated upstream); no DB involved — Redis alone handles the short-lived OTP.

## Run instructions

Prerequisite: Redis running locally (in the series: `docker compose` from video 02, Redis on `localhost:6379`), or set `REDIS_URL`.

```bash
npm install   # he used bun install; either works
npm run dev   # node src/index.js → Server running on port http://localhost:3000
```

Then, quickly (30s TTL!): `POST /otp` → copy the returned `otp` → `POST /otp/verify` with `{ "phone": "...", "otp": "..." }` (as a string), or poll `GET /otp/:phone/ttl` to watch it count down to `-2`.

`package.json` is reproduced exactly as shown (folder is `04-login-otp-with-ttl`, but the `"name"` field inside is `"04-login-otp"`):

```json
{
  "name": "04-login-otp",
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

Essentially none — every line was read from the final on-screen editor (final scroll frames ~13:14–13:22 and the post-Prettier view at ~18:24, frames `f_0080`, `f_0110`, `04dense/d_012`). Notes:

- Quote style: he types single quotes, VS Code/Prettier reformats to double quotes on save — the file above uses the final double-quoted form. Semantically identical.
- `console.log` final string is `'Server running on port http://localhost:3000'` — he first typed `'Server running on port 3000'`, then edited it mid-sentence to append the full URL (terminal output at `04dense/d_015` confirms: `Server running on port http://localhost:3000`).
- `EX 300 // OTP valid for 5 minutes` was changed to `EX 30 // OTP valid for 30 seconds` before running (~07:38) so expiry is demo-able; `30` is the final value. Raise it for production.
- The `Invalid OTP` (400) response text is verified in code (line 32, frame `f_0065`); only the expired and success responses were actually sent on screen.

Video timestamps correspond to `[mm:ss]` in the transcript.
