import express from "express";
import { config } from "./config";
const app = express();
app.use(express.json());
app.get("/health", (_req, res) => {
  res.json({ success: true, status: "ok", env: config.nodeEnv });
});
app.listen(config.port, () => {
  console.log(`${config.appName} listening on http://localhost:${config.port}`);
});
