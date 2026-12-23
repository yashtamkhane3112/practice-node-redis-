import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/user/:id/json", async (req, res) => {
  await redis.set(`user:${req.params.id}:json`, JSON.stringify(req.body));
  res.json({ savedAs: "json" });
});

app.get("/user/:id/json", async (req, res) => {
  const raw = await redis.get(`user:${req.params.id}:json`);
  res.json({ user: raw ? JSON.parse(raw) : null });
});

app.post("/user/:id/hash", async (req, res) => {
  await redis.hset(`user:${req.params.id}:hash`, req.body);
  res.json({ savedAs: "hash" });
});

app.get("/user/:id/hash", async (req, res) => {
  const user = await redis.hgetall(`user:${req.params.id}:hash`);
  res.json({ user });
});

app.get("/", (req, res) => {
  res.json({
    project: "05-user-profile-cache-json-vs-hash",
    video: "https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=16m01s",
    endpoints: [
      "POST /user/:id/json - Save user as JSON string",
      "GET /user/:id/json - Get user from JSON",
      "POST /user/:id/hash - Save user as Hash",
      "GET /user/:id/hash - Get user from Hash"
    ]
  });
});

app.listen(3002, () => {
  console.log("🚀 05-user-profile-cache-json-vs-hash running on http://localhost:3002");
});
