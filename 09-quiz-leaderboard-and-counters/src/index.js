// 09-quiz-leaderboard-and-counters — Live Leaderboard Assignment Solution
// Redis commands used: INCR, ZINCRBY, ZREVRANGE, ZREVRANK

import express from "express";
import Redis from "ioredis";

const app = express();
app.use(express.json());

// Connect to Memurai (Redis-compatible)
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

redis.on("connect", () => console.log("✅ Connected to Memurai for Leaderboard"));
redis.on("error", (err) => console.error("❌ Redis error:", err.message));

// Keys
const POST_VIEWS_PREFIX = "post:views:";      // post:views:{id} → counter
const LEADERBOARD_KEY = "leaderboard:scores"; // sorted set: userId → score

// 1. POST /post/:id/view — Increment post view count (INCR)
app.post("/post/:id/view", async (req, res) => {
  try {
    const postId = req.params.id;
    const key = `${POST_VIEWS_PREFIX}${postId}`;
    const views = await redis.incr(key);
    res.json({ postId, views });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. POST /leaderboard/score — Add points to user score (ZINCRBY)
// Body: { "userId": "user123", "points": 10.5 }
app.post("/leaderboard/score", async (req, res) => {
  try {
    const { userId, points } = req.body;

    if (!userId || points === undefined) {
      return res.status(400).json({ error: "userId and points are required" });
    }

    const score = await redis.zincrby(LEADERBOARD_KEY, points, userId);
    res.json({ userId, score: parseFloat(score) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. GET /leaderboard — Get top 10 leaders (ZREVRANGE)
app.get("/leaderboard", async (req, res) => {
  try {
    // ZREVRANGE key 0 9 WITHSCORES → top 10 highest scores
    const leaders = await redis.zrevrange(LEADERBOARD_KEY, 0, 9, "WITHSCORES");

    // Format: [userId1, score1, userId2, score2, ...] → array of objects
    const formatted = [];
    for (let i = 0; i < leaders.length; i += 2) {
      formatted.push({
        rank: i / 2 + 1,
        userId: leaders[i],
        score: parseFloat(leaders[i + 1]),
      });
    }

    res.json({ leaderboard: formatted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. GET /leaderboard/:userid/rank — Get user's rank (ZREVRANK)
app.get("/leaderboard/:userid/rank", async (req, res) => {
  try {
    const { userid } = req.params;

    // ZREVRANK returns 0-based rank (0 = #1), null if not in leaderboard
    const rank = await redis.zrevrank(LEADERBOARD_KEY, userid);

    if (rank === null) {
      return res.status(404).json({ userId: userid, rank: null, message: "User not in leaderboard" });
    }

    // Also get their current score
    const score = await redis.zscore(LEADERBOARD_KEY, userid);

    res.json({
      userId: userid,
      rank: rank + 1, // Convert to 1-based
      score: parseFloat(score),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Bonus: GET /post/:id/views — Check post views
app.get("/post/:id/views", async (req, res) => {
  try {
    const views = await redis.get(`${POST_VIEWS_PREFIX}${req.params.id}`);
    res.json({ postId: req.params.id, views: views ? parseInt(views) : 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.json({
    project: "09-quiz-leaderboard-and-counters",
    video: "https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=12m20s",
    endpoints: [
      "POST /post/:id/view - Increment post view count (INCR)",
      "GET /post/:id/views - Check post views",
      "POST /leaderboard/score - Add points to user (ZINCRBY)",
      "GET /leaderboard - Top 10 leaders (ZREVRANGE)",
      "GET /leaderboard/:userid/rank - User's rank (ZREVRANK)"
    ]
  });
});

app.listen(3006, () => {
  console.log("🚀 09-quiz-leaderboard-and-counters running on http://localhost:3006");
  console.log("");
  console.log("Endpoints:");
  console.log("  POST   /post/:id/view              → Increment post views (INCR)");
  console.log("  GET    /post/:id/views             → Check post views");
  console.log("  POST   /leaderboard/score          → Add points to user (ZINCRBY)");
  console.log("  GET    /leaderboard                → Top 10 leaders (ZREVRANGE)");
  console.log("  GET    /leaderboard/:userid/rank   → User's rank (ZREVRANK)");
});