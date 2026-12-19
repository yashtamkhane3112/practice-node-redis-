# 06 - Email Queue with Redis Lists

## 📺 Video Reference
**Chai aur Code - Redis Playlist Video 06**
- **Title**: Email queue with redis lists
- **Duration**: 12:55
- **Watch**: https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=12m55s
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO

## 🎯 What This Project Covers
- Building a job queue using Redis Lists
- `LPUSH` to add jobs, `RPOP` to process (FIFO queue)
- Foundation for understanding BullMQ (video 07)

## 🔧 Redis Commands Used
| Command | Purpose |
|---------|---------|
| `LPUSH key value` | Add job to front of queue (producer) |
| `RPOP key` | Remove and get job from end (consumer) |
| `LRANGE key 0 -1` | View all jobs in queue |
| `LLEN key` | Get queue length |

## 🚀 Running the Project
```bash
cd 06-email-queue-with-redis-lists
pnpm install
pnpm run dev
# Server starts on http://localhost:3003
```

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Project info & video link |
| `POST` | `/emails` | Queue an email job |
| `GET` | `/emails/prcess-one` | Process one email from queue |

## 🧪 Test Commands
```bash
# Queue an email
curl -X POST http://localhost:3003/emails \
  -H "Content-Type: application/json" \
  -d '{"to":"user@example.com","subject":"Hello","body":"Test email"}'

# Process one email
curl http://localhost:3003/emails/prcess-one

# Check queue length
curl http://localhost:3003/emails/prcess-one
```

## 🔍 Verify in Redis CLI
```bash
# View queue
redis-cli LRANGE queue:emails 0 -1

# Queue length
redis-cli LLEN queue:emails

# Pop manually
redis-cli RPOP queue:emails
```

## 💡 Key Learnings
- **List as Queue**: `LPUSH` + `RPOP` = FIFO queue
- **Producer/Consumer Pattern**: Separate processes for adding/processing
- **Atomic Operations**: `LPUSH`/`RPOP` are atomic
- **Limitations of Lists**:
  - No retry logic
  - No job persistence on crash
  - No scheduling/delayed jobs
  - No priority queues
  - No monitoring/dashboard
- **Next Step**: BullMQ (video 07) solves all these!

## 🎯 Queue Data Structure
```json
{
  "to": "user@example.com",
  "subject": "Hello",
  "body": "Test email",
  "createdAt": "2026-12-19T11:30:00.000Z"
}
```
Stored as JSON string in Redis List.