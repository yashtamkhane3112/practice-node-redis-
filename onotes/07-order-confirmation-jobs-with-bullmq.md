# 07 - Order Confirmation Jobs with BullMQ

## 📺 Video Reference
**Chai aur Code - Redis Playlist Video 07**
- **Title**: Your guide to BullMQ — Queue infrastructure
- **Duration**: 22:47
- **Watch**: https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=22m47s
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO

## 🎯 What This Project Covers
- Professional job queue with **BullMQ** (built on Redis)
- Retry logic, exponential backoff, job persistence
- Separate API (producer) and Worker (consumer) processes
- Job events: completed, failed, stalled

## 🔧 Architecture
```
┌─────────────┐     Redis (BullMQ)     ┌─────────────┐
│   API       │  ──────────────────►   │   Worker    │
│ (Producer)  │   Queue: "emails"      │ (Consumer)  │
└─────────────┘                        └─────────────┘
```

## 📁 Project Structure
```
07-order-confirmation-jobs-with-bullmq/
├── src/
│   ├── api.js      # Express API - adds jobs to queue
│   ├── queue.js    # BullMQ Queue configuration
│   └── worker.js   # BullMQ Worker - processes jobs
├── package.json
└── NOTES.md
```

## 🚀 Running the Project (Two Terminals Needed)

### Terminal 1: API Server
```bash
cd 07-order-confirmation-jobs-with-bullmq
pnpm install
node src/api.js
# Server on http://localhost:3004
```

### Terminal 2: Worker
```bash
cd 07-order-confirmation-jobs-with-bullmq
node src/worker.js
# Worker starts processing jobs
```

### Or in VS Code: Use "📦 Run 07 + Worker (BullMQ)" compound launch

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Project info & video link |
| `POST` | `/welcome-email` | Add welcome email job to queue |

## 🧪 Test Commands
```bash
# Add welcome email job
curl -X POST http://localhost:3004/welcome-email \
  -H "Content-Type: application/json" \
  -d '{"to":"user@example.com","name":"John"}'

# Response: {"message":"Welcome email job added to the queue!","jobId":"1"}
```

## 🔧 BullMQ Features Demonstrated
| Feature | Configuration |
|---------|---------------|
| **Retry Attempts** | `attempts: 3` |
| **Backoff Strategy** | Exponential, 1000ms delay |
| **Job Persistence** | Automatic (Redis-backed) |
| **Events** | `completed`, `failed` listeners |

## 🔍 Monitor in Redis CLI
```bash
# BullMQ keys pattern
redis-cli KEYS "bull:*"

# View queue
redis-cli LRANGE bull:emails:wait 0 -1

# View active jobs
redis-cli LRANGE bull:emails:active 0 -1

# View completed
redis-cli LRANGE bull:emails:completed 0 -1
```

## 💡 Key Learnings
- **BullMQ** = Production-ready queue on top of Redis
- **Separate Processes**: API (producer) ≠ Worker (consumer)
- **Reliability**: Jobs survive crashes, retries with backoff
- **Monitoring**: Built-in events, can add Bull Board dashboard
- **Scaling**: Run multiple workers for parallel processing
- **Redis Connection**: Shared via `queue.js` module

## 🎯 When to Use BullMQ vs Raw Lists
| Scenario | Use |
|----------|-----|
| Simple fire-and-forget, low volume | Redis Lists |
| Production apps, retries needed | **BullMQ** |
| Scheduled/delayed jobs | **BullMQ** |
| Priority queues | **BullMQ** |
| Job monitoring/dashboard | **BullMQ** + Bull Board |
| Distributed workers | **BullMQ** |