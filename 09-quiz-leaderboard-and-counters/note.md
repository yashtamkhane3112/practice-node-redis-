# 09 — Live Leaderboard with Redis (Assignment)

Source: Redis playlist, video 09
"Live leaderboard with Redis as assignment" (RTJMwBObHPE)

> This is the final-video assignment. The teacher does **not** type the
> solution in the video — you are expected to build it yourself.
> His words: *"we barely have to write 20–25 lines of code"*, but doing
> it yourself as an assignment is what makes Redis click.

## Project given to you (as shown on screen at ~10:38)

Folder `09-quiz-leaderboard-and-counters` contains only:

```
09-quiz-leaderboard-and-counters/
├── package.json          (given — see below)
└── docker-compose.yml    (given)
```

You create `src/index.js` yourself (the `dev` script in package.json
already points to it: `node src/index.js`). No extra packages to install.

Given `package.json`:

```json
{
  "name": "13-quiz-leaderboard-and-counters",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "node src/index.js"
  },
  "dependencies": {
    "express": "^4.18.3",
    "ioredis": "^5.4.1"
  }
}
```

## Assignment: build a Live Leaderboard using only these 4 Redis commands

Study/use these four commands — with just these, your live leaderboard
will be created:

| # | Command (ioredis) | Purpose in this assignment |
|---|-------------------|----------------------------|
| 1 | `INCR`            | Increment a counter atomically (post view count) |
| 2 | `ZINCRBY`         | Add points to a user's score in a sorted set |
| 3 | `ZREVRANGE`       | Get the top 10 leaders (highest score first) |
| 4 | `ZREVRANK`        | Get the rank of a particular user |

Why these matter: in a normal DB you'd have to SELECT → UPDATE, with
locking/transactions to survive concurrent updates. One Redis command
(`INCR` / `ZINCRBY`) does select + update + locking + transaction
behind the scenes, atomically. That is the whole point of the exercise.

## Endpoints you must create

Written on the whiteboard in the video:

| Method | Endpoint | What it should do | Redis command |
|--------|----------|-------------------|---------------|
| POST | `/post/:id/view` | Increment view count of a post (article id from URL param) | `INCR` |
| POST | `/leaderboard/score` | Add points to a user score. `userId` and `points` come from `request.body` (points can be fractional, e.g. 0.5, 10) | `ZINCRBY` |
| GET  | `/leaderboard` | Get top 10 leaders — no query/filter/sort-by needed, one command does it | `ZREVRANGE` |
| GET  | `/leaderboard/:userid/rank` | Get the rank of a particular user (`userid` from `request.params`) | `ZREVRANK` |

Teacher's notes on the endpoints:

- Endpoint 1 (`/post/:id/view`) is a learning endpoint — it is
  independent of the leaderboard endpoints below it. Hitting it
  increments the counter for that post id (e.g. `1`, `2`, …) each time.
- Endpoint 2: the user id and points are taken from `request.body`.
  Many users (10, 100, 500) may be playing simultaneously — that is
  exactly the "live" scenario (game scores, cricket scores changing
  constantly).
- Endpoint 3: just `ZREVRANGE` for the top 10. No SQL-style
  `SELECT … ORDER BY …` needed.
- Endpoint 4: take the user id from params and return its rank
  instantly via `ZREVRANK`.

## Rules / hints given in the video

- ~20–25 lines of code is enough.
- Dependencies are already provided; nothing else to install.
- Run Redis via the provided `docker-compose.yml`.
- Create `src/index.js` and start it with `npm run dev`.
- Server convention in this series: port `3000`, hardcoded
  (`app.listen(3000, …)`) — no port env-var boilerplate in this series.
- Redis connection convention used all series:
  `new Redis(process.env.REDIS_URL || "redis://localhost:6379")` (ioredis).
- After completing it, the teacher asks you to tag him on
  LinkedIn / Twitter / Instagram with your work.

## Small note the teacher added at the end (from video 08)

> In `package.json` scripts we run the API and the subscriber
> separately — the subscriber does **not** auto-start with the API.
> They are separate workers and must be run separately.
> (This applies to video 08's project, not this assignment.)
