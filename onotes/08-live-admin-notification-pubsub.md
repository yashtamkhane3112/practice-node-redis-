# 08 - Live Admin Notification with Pub/Sub

## 📺 Video Reference
**Chai aur Code - Redis Playlist Video 08**
- **Title**: Build a pub sub with Redis
- **Duration**: 14:54
- **Watch**: https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=14m54s
- **Playlist**: https://youtube.com/playlist?list=PLkravDUKJN0JWfllRfj0cEcTn2etynCdO

## 🎯 What This Project Covers
- Redis **Pub/Sub** (Publish/Subscribe) pattern
- Real-time notifications to multiple subscribers
- Separate Publisher (API) and Subscriber processes

## 🔧 Architecture
```
┌─────────────┐     Redis Pub/Sub      ┌─────────────────┐
│   API       │  ──────────────────►   │   Subscriber    │
│ (Publisher) │   Channel: "notifications" │ (Listener)   │
└─────────────┘                        └─────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │   Subscriber 2  │
                                    │   (Another)     │
                                    └─────────────────┘
```

## 📁 Project Structure
```
08-live-admin-notification-pubsub/
├── src/
│   ├── api.js        # Express API - publishes notifications
│   └── subscriber.js # Redis subscriber - listens for messages
├── package.json
└── NOTES.md
```

## 🚀 Running the Project (Two Terminals Needed)

### Terminal 1: API Server
```bash
cd 08-live-admin-notification-pubsub
pnpm install
node src/api.js
# Server on http://localhost:3005
```

### Terminal 2: Subscriber
```bash
cd 08-live-admin-notification-pubsub
node src/subscriber.js
# Subscriber connects and waits for messages
```

### Or in VS Code: Use "📡 Run 08 Pub/Sub (API + Subscriber)" compound launch

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Project info & video link |
| `POST` | `/notifications` | Publish notification to channel |

## 🧪 Test Commands
```bash
# Publish notification
curl -X POST http://localhost:3005/notifications \
  -H "Content-Type: application/json" \
  -d '{"title":"New Order Received"}'

# Response: {"message":"Notification sent to 1 subscribers"}
```

## 🔧 Redis Pub/Sub Commands
| Command | Purpose |
|---------|---------|
| `PUBLISH channel message` | Send message to channel |
| `SUBSCRIBE channel` | Listen to channel |
| `UNSUBSCRIBE channel` | Stop listening |
| `PUBSUB CHANNELS` | List active channels |
| `PUBSUB NUMSUB channel` | Count subscribers |

## 🔍 Verify in Redis CLI
```bash
# Subscribe to channel (interactive)
redis-cli SUBSCRIBE notifications

# Publish from another terminal
redis-cli PUBLISH notifications '{"title":"Test","time":"2026-12-19"}'

# Check active channels
redis-cli PUBSUB CHANNELS

# Count subscribers
redis-cli PUBSUB NUMSUB notifications
```

## 💡 Key Learnings
- **Fire-and-Forget**: Messages not persisted (no history)
- **Multiple Subscribers**: One message → all subscribers
- **No Acknowledgment**: Publisher doesn't know who received
- **Use Cases**:
  - Real-time notifications
  - Chat applications
  - Live updates/dashboards
  - Cache invalidation signals
  - Inter-service communication

## ⚠️ Limitations
| Limitation | Solution |
|------------|----------|
| No message persistence | Use Redis Streams (video 09) |
| No delivery guarantee | Use Streams with consumer groups |
| No message history | Use Streams |
| Subscriber must be online | Use Streams |

## 🎯 Pub/Sub vs Streams vs Lists
| Feature | Pub/Sub | Lists | Streams |
|---------|---------|-------|---------|
| Persistence | ❌ | ✅ | ✅ |
| Multiple consumers | ✅ | ❌ (1) | ✅ (groups) |
| Message history | ❌ | ✅ | ✅ |
| Consumer groups | ❌ | ❌ | ✅ |
| Ordering | ✅ | ✅ | ✅ |
| Best for | Real-time signals | Job queues | Event sourcing |