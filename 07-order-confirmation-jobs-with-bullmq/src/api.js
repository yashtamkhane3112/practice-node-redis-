import express from "express";
import { emailQueue } from "./queue.js";

const app = express();

app.use(express.json());

app.post("/welcome-email", async (req, res) => {
  const job = emailQueue.add(
    "send-welcome-email",
    {
      to: req.body.to,
      name: req.body.name || "Leaner",
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000,
      },
    },
  );
  res.json({ message: "Welcome email job added to the queue!", jobId: job.id });
});

app.get("/", (req, res) => {
  res.json({
    project: "07-order-confirmation-jobs-with-bullmq",
    video: "https://youtu.be/PLkravDUKJN0JWfllRfj0cEcTn2etynCdO?t=22m47s",
    endpoints: [
      "POST /welcome-email - Add welcome email job to BullMQ queue"
    ],
    note: "Run worker.js separately: node src/worker.js"
  });
});

app.listen(3004, () => {
  console.log("🚀 07-order-confirmation-jobs-with-bullmq API running on http://localhost:3004");
});
