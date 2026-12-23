import dotenv from "dotenv";
dotenv.config();
const port = Number(process.env.PORT ?? 3000);
if (Number.isNaN(port) || port <= 0) {
  throw new Error("PORT must be a positive number — check your .env");
}
export const config = Object.freeze({
  port,
  nodeEnv: process.env.NODE_ENV ?? "development",
  appName: process.env.APP_NAME ?? "node-starter",
});
