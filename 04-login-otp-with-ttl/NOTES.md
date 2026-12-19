# 04 - Login OTP with TTL

## 📺 Video Reference
**Chai aur Code - Redis Playlist Video 04**
- **Title**: Building a OTP verification with Redis
- **Duration**: 20:24
- **Watch**: https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=20m24s
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO

## 🎯 What This Project Covers
- OTP generation and storage with automatic expiry
- Using Redis `EX` (expiry) option for TTL
- Phone-based OTP verification flow

## 🔧 Redis Commands Used
| Command | Purpose |
|---------|---------|
| `SET key value EX seconds` | Store OTP with 30-second TTL |
| `GET key` | Retrieve OTP for verification |
| `TTL key` | Check remaining time |
| `DEL key` | Delete OTP after verification |

## 🚀 Running the Project
```bash
cd 04-login-otp-with-ttl
pnpm install
pnpm run dev
# Server starts on http://localhost:3001
```

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Project info & video link |
| `POST` | `/otp` | Send OTP to phone (returns OTP for testing) |
| `POST` | `/otp/verify` | Verify OTP |
| `GET` | `/otp/:phone/ttl` | Get remaining TTL for phone's OTP |

## 🧪 Test Commands
```bash
# Send OTP
curl -X POST http://localhost:3001/otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210"}'

# Verify OTP (use OTP from response above)
curl -X POST http://localhost:3001/otp/verify \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210","otp":"123456"}'

# Check TTL
curl http://localhost:3001/otp/9876543210/ttl
```

## 🔍 Verify in Redis CLI
```bash
# Check OTP and TTL
redis-cli GET otp:9876543210
redis-cli TTL otp:9876543210

# After expiry, key auto-deletes
redis-cli EXISTS otp:9876543210
```

## 💡 Key Learnings
- **TTL (Time To Live)**: Automatic expiry without manual cleanup
- `SET key value EX 30` = set with 30-second expiry
- OTP pattern: `otp:{phone}` as key
- Atomic operations prevent race conditions
- Real-world: Send OTP via SMS/email, not in response