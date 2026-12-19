import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("notifications", async (req, res) => {
  const payload = {
    title: req.body.title || "Default Title",
    createdAt: new Date().toISOString(),
  };
  const receivers = await publisher.publish(
    "notifications",
    JSON.stringify(payload),
  );
  res.json({ message: `Notification sent to ${receivers} subscribers` });
});

app.get("/", (req, res) => {
  res.json({
    project: "08-live-admin-notification-pubsub",
    video: "https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=14m54s",
    endpoints: [
      "POST /notifications - Publish notification to channel"
    ],
    note: "Run subscriber.js separately: node src/subscriber.js"
  });
});

app.listen(3005, () => {
  console.log("🚀 08-live-admin-notification-pubsub API running on http://localhost:3005");
});
