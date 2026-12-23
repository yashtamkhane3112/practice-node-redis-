const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", "..", "..", "..", "..", ".env") });
const port = Number(process.env.PORT ?? 3606);
if (Number.isNaN(port) || port <= 0) throw new Error("PORT must be a positive number");
module.exports = Object.freeze({
  port,
  nodeEnv: process.env.NODE_ENV || "development",
  appName: process.env.APP_NAME || "node-practice-day6",
});
