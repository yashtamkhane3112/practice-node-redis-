# Redis Practice — Chai aur Code Playlist

> **Complete code from the 9-video Redis playlist by Chai aur Code**
> All projects configured to run simultaneously on different ports with **Memurai** (Redis for Windows)

## 📺 Playlist
**Chai aur Code — Redis Chai aur Code (9 videos)**
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO
- **Channel**: https://youtube.com/@chaiaurcode

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18+)
- **pnpm** (`npm install -g pnpm`)
- **Memurai** running on `localhost:6379` (or any Redis-compatible server)

### Install All Dependencies
```bash
# From root folder
cd D:\NodeProjects\redis-practice

# Install each project (or use VS Code tasks)
cd 03-site-banner && pnpm install
cd 04-login-otp-with-ttl && pnpm install
cd 05-user-profile-cache-json-vs-hash && pnpm install
cd 06-email-queue-with-redis-lists && pnpm install
cd 07-order-confirmation-jobs-with-bullmq && pnpm install
cd 08-live-admin-notification-pubsub && pnpm install
cd 09-quiz-leaderboard-and-counters && pnpm install
```

---

## 🎯 Projects Overview

| # | Project | Port | Video | Key Redis Concepts |
|---|---------|------|-------|-------------------|
| 01 | Foundation of Redis | — | [30:26](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=30m26s) | Theory only |
| 02 | Setup Local Redis | — | [19:28](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=19m28s) | Docker Compose |
| **03** | **Site Banner APIs** | **3000** | [14:12](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=14m12s) | `SET`, `GET`, `DEL`, `EXISTS` |
| **04** | **Login OTP with TTL** | **3001** | [20:24](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=20m24s) | `SET EX`, `TTL`, auto-expiry |
| **05** | **User Profile: JSON vs Hash** | **3002** | [16:01](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=16m01s) | `HSET`, `HGETALL` vs `SET`/`GET` |
| **06** | **Email Queue with Lists** | **3003** | [12:55](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=12m55s) | `LPUSH`, `RPOP`, queue pattern |
| **07** | **BullMQ Job Queue** | **3004** | [22:47](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=22m47s) | BullMQ, retries, backoff, workers |
| **08** | **Pub/Sub Notifications** | **3005** | [14:54](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=14m54s) | `PUBLISH`, `SUBSCRIBE`, real-time |
| **09** | **Live Leaderboard** | **3006** | [12:20](https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=12m20s) | `INCR`, `ZINCRBY`, `ZREVRANGE`, `ZREVRANK` |

---

## 🖥️ Run in VS Code (Recommended)

### Option 1: Run All Simultaneously
1. Open folder in VS Code: `File → Open Folder → D:\NodeProjects\redis-practice`
2. Press `F5` or `Run → Start Debugging`
3. Select **"🚀 Run All 7 Projects"** from dropdown
4. All 7 servers start in separate terminals

### Option 2: Run Specific Combinations
| Compound Launch | Projects |
|-----------------|----------|
| 🚀 Run All 7 Projects | 03, 04, 05, 06, 07, 08, 09 |
| 📦 Run 07 + Worker (BullMQ) | 07 API + 07 Worker |
| 📡 Run 08 Pub/Sub | 08 API + 08 Subscriber |

### Option 3: Individual Projects
Select any single configuration from dropdown (e.g., "03-site-banner")

---

## 🔧 Manual Terminal Commands

```bash
# Project 03 - Site Banner (port 3000)
cd 03-site-banner && node src/index.js

# Project 04 - OTP with TTL (port 3001)
cd 04-login-otp-with-ttl && node src/index.js

# Project 05 - JSON vs Hash (port 3002)
cd 05-user-profile-cache-json-vs-hash && node src/index.js

# Project 06 - Email Queue (port 3003)
cd 06-email-queue-with-redis-lists && node src/index.js

# Project 07 - BullMQ (port 3004) - NEEDS 2 TERMINALS
cd 07-order-confirmation-jobs-with-bullmq
# Terminal 1: node src/api.js
# Terminal 2: node src/worker.js

# Project 08 - Pub/Sub (port 3005) - NEEDS 2 TERMINALS
cd 08-live-admin-notification-pubsub
# Terminal 1: node src/api.js
# Terminal 2: node src/subscriber.js

# Project 09 - Leaderboard (port 3006)
cd 09-quiz-leaderboard-and-counters && node src/index.js
```

---

## 🌐 GUI Tools

### Redis Commander (Browser GUI)
```bash
npx --yes redis-commander --redis-host localhost --redis-port 6379
# Open http://localhost:8081
```

### VS Code Redis Extension
1. Install "Redis" extension (by Redis)
2. `Ctrl+Shift+P` → "Redis: Connect" → `redis://localhost:6379`

### Memurai CLI (Built-in)
```bash
# Windows
& "D:\Program Files\Memurai\memurai-cli.exe" ping
& "D:\Program Files\Memurai\memurai-cli.exe" KEYS "*"
```

---

## 📝 Project Notes (Each Folder)

Each project has a `NOTES.md` with:
- ✅ Video timestamp link
- ✅ Redis commands reference table
- ✅ API endpoints documentation
- ✅ Test `curl` commands
- ✅ Redis CLI verification commands
- ✅ Key learnings & concepts

```
03-site-banner/NOTES.md
04-login-otp-with-ttl/NOTES.md
05-user-profile-cache-json-vs-hash/NOTES.md
06-email-queue-with-redis-lists/NOTES.md
07-order-confirmation-jobs-with-bullmq/NOTES.md
08-live-admin-notification-pubsub/NOTES.md
09-quiz-leaderboard-and-counters/NOTES.md
```

---

## 🔗 Redis Connection (All Projects)

All projects use the same connection pattern:
```javascript
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
```

**Environment Variable** (optional):
```bash
# Linux/Mac
export REDIS_URL=redis://localhost:6379

# Windows PowerShell
$env:REDIS_URL="redis://localhost:6379"

# Windows CMD
set REDIS_URL=redis://localhost:6379
```

---

## 🐳 Original Docker Setup (From Course)

The course uses Docker Compose (in `02-setup-local-redis/docker-compose.yml`):
```yaml
services:
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
```

**We use Memurai instead** — native Windows Redis, no Docker needed!

---

## 📚 Redis Command Quick Reference

| Category | Commands |
|----------|----------|
| **Strings** | `SET`, `GET`, `INCR`, `DECR`, `MSET`, `MGET` |
| **Hashes** | `HSET`, `HGET`, `HGETALL`, `HDEL`, `HINCRBY` |
| **Lists** | `LPUSH`, `RPUSH`, `LPOP`, `RPOP`, `LRANGE`, `LLEN` |
| **Sets** | `SADD`, `SREM`, `SMEMBERS`, `SISMEMBER`, `SCARD` |
| **Sorted Sets** | `ZADD`, `ZINCRBY`, `ZRANGE`, `ZREVRANGE`, `ZRANK`, `ZREVRANK`, `ZSCORE` |
| **Pub/Sub** | `PUBLISH`, `SUBSCRIBE`, `UNSUBSCRIBE`, `PUBSUB` |
| **Keys** | `KEYS`, `EXISTS`, `DEL`, `EXPIRE`, `TTL`, `TYPE` |
| **Server** | `PING`, `INFO`, `CONFIG`, `CLIENT`, `MONITOR` |

---

## 🏷️ Tags / Topics Covered

- `redis` `memurai` `ioredis` `express` `nodejs`
- `key-value` `ttl` `hash` `json` `queue` `bullmq`
- `pubsub` `sorted-sets` `leaderboard` `atomic-operations`

---

## 🤝 Credits

- **Course**: [Chai aur Code - Redis Playlist](https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO)
- **Instructor**: Hitesh Choudhary
- **Redis on Windows**: [Memurai](https://www.memurai.com/)
- **Queue Library**: [BullMQ](https://bullmq.io/)

---

## 📄 License

Code typed from educational videos for learning purposes. Original content by Chai aur Code.