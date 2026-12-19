# 05 - User Profile Cache: JSON vs Hash

## 📺 Video Reference
**Chai aur Code - Redis Playlist Video 05**
- **Title**: User profile in Redis — JSON vs HASH
- **Duration**: 16:01
- **Watch**: https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=16m01s
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO

## 🎯 What This Project Covers
- Two ways to store user profiles in Redis
- JSON string (using `SET`/`GET`) vs Hash (using `HSET`/`HGETALL`)
- Performance and use-case differences

## 🔧 Redis Commands Used
| Approach | Commands |
|----------|----------|
| **JSON String** | `SET user:{id}:json {json}`, `GET user:{id}:json` |
| **Hash** | `HSET user:{id}:hash field value...`, `HGETALL user:{id}:hash` |

## 🚀 Running the Project
```bash
cd 05-user-profile-cache-json-vs-hash
pnpm install
pnpm run dev
# Server starts on http://localhost:3002
```

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Project info & video link |
| `POST` | `/user/:id/json` | Save user as JSON string |
| `GET` | `/user/:id/json` | Get user from JSON |
| `POST` | `/user/:id/hash` | Save user as Hash |
| `GET` | `/user/:id/hash` | Get user from Hash |

## 🧪 Test Commands
```bash
# Save as JSON
curl -X POST http://localhost:3002/user/1/json \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","age":30}'

# Get JSON
curl http://localhost:3002/user/1/json

# Save as Hash
curl -X POST http://localhost:3002/user/1/hash \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@example.com","age":25}'

# Get Hash
curl http://localhost:3002/user/1/hash
```

## 🔍 Verify in Redis CLI
```bash
# JSON approach
redis-cli GET user:1:json

# Hash approach
redis-cli HGETALL user:1:hash
redis-cli HGET user:1:hash name
redis-cli HGET user:1:hash email
```

## 💡 Key Learnings

### JSON String (`SET`/`GET`)
- ✅ Simple, single key
- ✅ Good for nested objects
- ✅ Atomic read/write of entire object
- ❌ Must parse/stringify every time
- ❌ Can't update single field atomically
- ❌ Larger memory for repeated field names

### Hash (`HSET`/`HGETALL`)
- ✅ Field-level access
- ✅ Atomic single-field updates
- ✅ More memory efficient (shared field names)
- ✅ `HINCRBY` for counters
- ❌ Flat structure only (no nesting)
- ❌ Must fetch all fields with `HGETALL`

## 🎯 When to Use Which
| Use Case | Recommended |
|----------|-------------|
| Simple flat objects, frequent partial updates | **Hash** |
| Nested objects, read/write entire object | **JSON** |
| Need RedisSearch/RedisJSON modules | **JSON** (with modules) |
| Counters, leaderboards | **Hash** + `HINCRBY` |