# redis-practice — Redis practice code & notes

Code **typed on-screen by the teacher in the videos** (not copied from
GitHub), retrieved frame-by-frame from the playlist
<https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO>
(9 videos).

Folders are numbered by video order.

## Playlist

| # | Video | Folder | Length |
|---|-------|--------|--------|
| 01 | What is Redis and why it exists | `01-foundation-of-redis` | 30:26 |
| 02 | Complete local setup to learn Redis | `02-setup-local-redis` | 19:28 |
| 03 | Site banner APIs with Redis | `03-site-banner` | 14:12 |
| 04 | Building a OTP verification with Redis | `04-login-otp-with-ttl` | 20:24 |
| 05 | User profile in Redis — JSON vs HASH | `05-user-profile-cache-json-vs-hash` | 16:01 |
| 06 | Email queue with redis lists | `06-email-queue-with-redis-lists` | 12:55 |
| 07 | Your guide to BullMQ — Queue infrastructure | `07-order-confirmation-jobs-with-bullmq` | 22:47 |
| 08 | Build a pub sub with Redis | `08-live-admin-notification-pubsub` | 14:54 |
| 09 | Live leaderboard with Redis as assignment | `09-quiz-leaderboard-and-counters` | 12:20 |

## Common setup in every project (videos 02+)

- Redis (and MongoDB) run via `docker-compose` — see
  `02-setup-local-redis/docker-compose.yml`.
- Node code uses **ioredis** default import + express, `"type": "module"`,
  client line: `new Redis(process.env.REDIS_URL || "redis://localhost:6379")`.
- Servers are started with a hardcoded `app.listen(3000, …)` and run via
  `npm run dev` (`node src/index.js`, or `src/api.js` in video 08).

## Last video (09) — the assignment

Video 09 has **no solution code typed** — it is an assignment-only
video. The full assignment (Live Leaderboard endpoints
`/post/:id/view`, `/leaderboard/score`, `/leaderboard`,
`/leaderboard/:userid/rank` using `INCR`, `ZINCRBY`, `ZREVRANGE`,
`ZREVRANK`, plus the given starter `package.json`) is in:

**[`09-quiz-leaderboard-and-counters/note.md`](09-quiz-leaderboard-and-counters/note.md)**

Each project folder also has a `note.md` with its endpoints,
Redis commands, and how the teacher tested it. Any line that had to be
reconstructed from partial frames is listed in that folder's README
under "Reconstructed / uncertain lines".
