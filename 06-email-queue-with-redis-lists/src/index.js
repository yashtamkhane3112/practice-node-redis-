import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const QUEUE_KEY = "queue:emails";

app.post("/emails", async (req, res) => {
  const job = {
    to: req.body.to,
    subject: req.body.subject || "No subject",
    body: req.body.body || "No content",
    createdAt: new Date().toISOString(),
  };

  await redis.lpush(QUEUE_KEY, JSON.stringify(job));
  res.json({ queued: true, job });
});

app.get("/emails/prcess-one", async (req, res) => {
  const rawJob = await redis.rpop(QUEUE_KEY);
  if (!rawJob) {
    return res.json({ message: "No jobs in the queue" });
  }

  const job = JSON.parse(rawJob);
  // Simulate email sending
  res.json({ message: "Email sent", job });
});

app.get("/", (req, res) => {
  res.json({
    project: "06-email-queue-with-redis-lists",
    video: "https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=12m55s",
    endpoints: [
      "POST /emails - Queue an email job",
      "GET /emails/prcess-one - Process one email from queue"
    ]
  });
});

app.listen(3003, () => {
  console.log("🚀 06-email-queue-with-redis-lists running on http://localhost:3003");
});
