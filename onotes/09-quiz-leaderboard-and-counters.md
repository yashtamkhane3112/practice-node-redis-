# 09 - Live Leaderboard with Redis (Assignment Solution)

## 📺 Video Reference
**Chai aur Code - Redis Playlist Video 09**
- **Title**: Live leaderboard with Redis as assignment
- **Duration**: 12:20
- **Watch**: https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=12m20s
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO

## 🎯 Assignment Overview
> **Teacher's words**: *"we barely have to write 20–25 lines of code"*
>
> Build a Live Leaderboard using only **4 Redis commands**:
> 1. `INCR` - Increment post view counter
> 2. `ZINCRBY` - Add points to user score (sorted set)
> 3. `ZREVRANGE` - Get top 10 leaders
> 4. `ZREVRANK` - Get user's rank

## 🔧 Redis Commands Used
| # | Command | Purpose | Time Complexity |
|---|---------|---------|-----------------|
| 1 | `INCR key` | Atomic counter for post views | O(1) |
| 2 | `ZINCRBY key increment member` | Add points to user score | O(log N) |
| 3 | `ZREVRANGE key 0 9 WITHSCORES` | Top 10 highest scores | O(log N + M) |
| 4 | `ZREVRANK key member` | User's rank (0-based) | O(log N) |

## 📁 Project Structure
```
09-quiz-leaderboard-and-counters/
├── src/
│   └── index.js      # Complete solution (~35 lines)
├── package.json
└── NOTES.md
```

## 🚀 Running the Project
```bash
cd 09-quiz-leaderboard-and-counters
pnpm install
pnpm run dev
# Server on http://localhost:3006
```

## 📡 API Endpoints
| Method | Endpoint | Redis Command | Description |
|--------|----------|---------------|-------------|
| `GET` | `/` | - | Project info & video link |
| `POST` | `/post/:id/view` | `INCR` | Increment post view count |
| `GET` | `/post/:id/views` | `GET` | Check post views |
| `POST` | `/leaderboard/score` | `ZINCRBY` | Add points to user |
| `GET` | `/leaderboard` | `ZREVRANGE` | Top 10 leaders |
| `GET` | `/leaderboard/:userid/rank` | `ZREVRANK` | User's rank + score |

## 🧪 Test Commands
```bash
# Increment post views
curl -X POST http://localhost:3006/post/1/view
curl -X POST http://localhost:3006/post/1/view
curl http://localhost:3006/post/1/views

# Add scores to leaderboard
curl -X POST http://localhost:3006/leaderboard/score \
  -H "Content-Type: application/json" \
  -d '{"userId":"player1","points":100}'

curl -X POST http://localhost:3006/leaderboard/score \
  -H "Content-Type: application/json" \
  -d '{"userId":"player2","points":250}'

curl -X POST http://localhost:3006/leaderboard/score \
  -H "Content-Type: application/json" \
  -d '{"userId":"player3","points":50}'

# Get top 10 leaderboard
curl http://localhost:3006/leaderboard

# Get user rank
curl http://localhost:3006/leaderboard/player1/rank
curl http://localhost:3006/leaderboard/player2/rank
```

## 🔍 Verify in Redis CLI
```bash
# Post views (simple counter)
redis-cli GET post:views:1

# Leaderboard (sorted set)
redis-cli ZRANGE leaderboard:scores 0 -1 WITHSCORES

# User rank (0-based)
redis-cli ZREVRANK leaderboard:scores player1

# User score
redis-cli ZSCORE leaderboard:scores player1
```

## 💡 Key Learnings

### Why These 4 Commands?
| Normal DB Approach | Redis Approach |
|-------------------|----------------|
| `SELECT views FROM posts WHERE id=1` | `INCR post:views:1` |
| `UPDATE posts SET views=views+1 WHERE id=1` | (atomic, single command) |
| Race conditions possible | **Atomic, no races** |
| `SELECT score FROM users ORDER BY score DESC LIMIT 10` | `ZREVRANGE leaderboard 0 9 WITHSCORES` |
| `SELECT COUNT(*) FROM users WHERE score > my_score` | `ZREVRANK leaderboard me` |
| Multiple queries, locks needed | **Single command, O(log N)** |

### Sorted Sets (ZSET) Are Perfect For Leaderboards
- **Score** = user's points (sorting key)
- **Member** = userId (unique identifier)
- **Automatic ordering** by score (highest first with `ZREVRANGE`)
- **O(log N)** for insert, rank, range queries

### Atomicity Matters
```javascript
// Without Redis: RACE CONDITION
const views = await db.get('post:1');
await db.set('post:1', views + 1);  // Two requests = lost update!

// With Redis: ATOMIC
await redis.incr('post:views:1');   // Always correct!
```

## 🎯 Real-World Applications
- **Gaming**: Live leaderboards, high scores
- **Analytics**: Page view counters, event tracking
- **Social**: Like counts, share counts
- **E-commerce**: Product view counts, trending products
- **IoT**: Device metrics, sensor readings

## 📝 Teacher's Assignment Notes
> *"Endpoint 1 (`/post/:id/view`) is a learning endpoint — it is independent of the leaderboard endpoints below it."*
>
> *"Many users (10, 100, 500) may be playing simultaneously — that is exactly the 'live' scenario."*
>
> *"In a normal DB you'd have to SELECT → UPDATE, with locking/transactions. One Redis command does select + update + locking + transaction behind the scenes, atomically. That is the whole point of the exercise."*