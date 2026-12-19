# 03 - Site Banner APIs with Redis

## 📺 Video Reference
**Chai aur Code - Redis Playlist Video 03**
- **Title**: Site banner APIs with Redis
- **Duration**: 14:12
- **Watch**: https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=14m12s
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO

## 🎯 What This Project Covers
- Basic Redis `SET`, `GET`, `DEL`, `EXISTS` commands
- Building a simple banner API with Express + ioredis
- Storing/retrieving a message string in Redis

## 🔧 Redis Commands Used
| Command | Purpose |
|---------|---------|
| `SET key value` | Store banner message |
| `GET key` | Retrieve banner message |
| `DEL key` | Delete banner |
| `EXISTS key` | Check if banner exists |

## 🚀 Running the Project
```bash
cd 03-site-banner
pnpm install
pnpm run dev
# Server starts on http://localhost:3000
```

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Project info & video link |
| `POST` | `/banner` | Set banner message |
| `GET` | `/banner` | Get banner message |
| `DELETE` | `/banner` | Delete banner |
| `GET` | `/banner/exists` | Check if banner exists |

## 🧪 Test Commands
```bash
# Set banner
curl -X POST http://localhost:3000/banner \
  -H "Content-Type: application/json" \
  -d '{"message":"Welcome to Redis!"}'

# Get banner
curl http://localhost:3000/banner

# Check exists
curl http://localhost:3000/banner/exists

# Delete banner
curl -X DELETE http://localhost:3000/banner
```

## 🔍 Verify in Redis CLI
```bash
# Direct Redis commands
redis-cli GET app:banner
redis-cli EXISTS app:banner
redis-cli DEL app:banner
```

## 💡 Key Learnings
- Redis as a simple key-value store
- Atomic operations (SET/GET are atomic)
- Connection string: `redis://localhost:6379`
- Using `process.env.REDIS_URL || "redis://localhost:6379"` for flexibility