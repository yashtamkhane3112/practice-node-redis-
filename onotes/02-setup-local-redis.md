# 02 — Complete local setup to learn Redis

Local setup with Docker: one Redis container and one MongoDB container,
plus a tiny Express app that pings Redis and connects to MongoDB.
Redis and MongoDB are independent — the series just uses MongoDB as the
base DB alongside Redis (~01:04–01:45 in the video).

## Files

- `docker-compose.yml` — created on screen ~03:06–07:24; exact content in
  this folder.
- `package.json` — shown on screen ~10:53 and again ~17:05–17:25 (after
  adding `"type": "module"`); exact content in this folder.
- `src/index.js` — typed on screen ~11:15–16:41; exact content in
  `src/index.js`.
- `src/` holds the app code; `package.json` lives at the folder root so
  the same layout can be reused in every later video (~09:48–10:06).

## How to run

```bash
# from this folder (02-setup-local-redis) — install Docker first
docker compose up          # ~07:30; "-d" detached mode also mentioned ~07:41
# first run pulls both images (redis:7-alpine, mongo:7)

bun i                      # ~10:21 he runs bun install (npm/pnpm also fine)
# installs only 3 deps: express, ioredis, mongoose

npm run dev                # ~16:56; runs "node src/index.js"
# -> Server is running on port 3000
```

Notes from the video:

- Use `docker compose up` (no dash) — the old `docker-compose` form is
  outdated (~07:34).
- `"type": "module"` was **not** in the original `package.json`; Node
  warned `MODULE_TYPELESS_PACKAGE_JSON` (~17:05) and he added
  `"type": "module"` after `"private": true` (~17:18), then re-ran
  `npm run dev` cleanly (~17:23).

## docker-compose.yml (as created, ~03:51–07:24)

- Service `redis`: image `redis:7-alpine` (he deliberately avoids
  `latest`), container name `redis`, port `"6379:6379"`,
  `command: ["redis-server", "--appendonly", "yes"]` (append-only
  persistence on disk), volume `redis-data:/data`.
- Service `mongo`: image `mongo:7`, container name `mongo`,
  port `"27017:27017"`, environment
  `MONGO_INITDB_DATABASE: redis`, volume `mongo-data:/data/db`.
- Top-level volumes: `redis-data:` and `mongo-data:` (empty = named
  volumes; data survives container restarts).
- Verified running in Docker Desktop ~08:31: `redis`
  (`redis:7-alpine`, 6379) and `mongo` (`mongo:7`, 27017).

## src/index.js (as typed, ~11:15–16:41)

- Imports (single quotes as typed):
  `express`, default-import `Redis` from `ioredis`, `mongoose`.
- `const app = express();`
- Redis client (exact form, ~12:41):
  ```js
  const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
  ```
- `GET /redis` (~13:23): `const reply = await redis.ping();` then
  `res.json({ redis: reply });`
- `GET /mongo` (~14:46, **not** `/mongodb` and **not** `/db`):
  ```js
  const url = process.env.MONGO_URL || 'mongodb://localhost:27017/redis';

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(url)
  }
  res.json({mongo: "connected", database: mongoose.connection.name})
  ```
- `app.listen(3000, ...)` logging `'Server is running on port 3000'`
  (~16:30).

## Endpoints tested (RequestKit client, ~17:46–18:35)

```http
GET http://localhost:3000/redis
```
Response shown (~18:13, 200 OK, 14 ms):
```json
{
  "redis" : "PONG"
}
```

```http
GET http://localhost:3000/mongo
```
Response shown (~18:28, 200 OK, 22 ms) — note the DB name is
`redis` (underscores), matching `MONGO_INITDB_DATABASE`:
```json
{
  "mongo" : "connected"
  "database" : "redis"
}
```

## Reconstructed / uncertain lines

- Quote style & semicolons in `src/index.js`: as typed he uses single
  quotes with semicolons, except the `/mongo` block where
  `await mongoose.connect(url)` and the final `res.json(...)` are shown
  **without** semicolons (~16:02–16:36), and `"connected"` is double-quoted.
  On save, VS Code/Prettier reformats the file to double quotes, adds
  semicolons and wraps the `MONGO_URL` line (seen at ~18:45). The file
  here keeps the as-typed form; behaviour is identical.
- Intermediate lines he typed then deleted/rewrote (not in the final
  file): a top-level
  `const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/redis-demo';`
  (~13:15, replaced by the `/redis` endpoint), an earlier
  `const value = await redis.get('mykey');` (~13:45, replaced by
  `redis.ping()`), `res.send(\`Redis replied with: ${reply}\`);`
  (~14:11, then `res.json({message: ...})`, finally `res.json({ redis: reply })`),
  and a stray `const start = async () => {` (~14:46, deleted).
- `package.json` `"type": "module"` added at ~17:18 (see above) — the
  file in this folder is the final version with it included.
- Folder created for video 01 is named `01 foundation of redis` on
  screen (spaces); in this repo it is `01-foundation-of-redis`.
