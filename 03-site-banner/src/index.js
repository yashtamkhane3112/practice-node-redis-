import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const BANNER_KEY = "app:banner";

app.post("/banner", async (req, res) => {
  await redis.set(BANNER_KEY, req.body.message || "Welcome to redis!");
  res.json({ success: true });
});

app.get("/banner", async (req, res) => {
  const message = await redis.get(BANNER_KEY);
  res.json({ message });
});

app.delete("/banner", async (req, res) => {
  await redis.del(BANNER_KEY);
  res.json({ success: true });
});

app.get("/banner/exists", async (req, res) => {
  const exists = await redis.exists(BANNER_KEY);
  res.json({ exists: Boolean(exists) });
});

app.get("/", (req, res) => {
  res.json({
    project: "03-site-banner",
    video: "https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=19m28s",
    endpoints: [
      "POST /banner - Set banner message",
      "GET /banner - Get banner message",
      "DELETE /banner - Delete banner",
      "GET /banner/exists - Check if banner exists"
    ]
  });
});

app.listen(3000, () => {
  console.log("🚀 03-site-banner running on http://localhost:3000");
});
