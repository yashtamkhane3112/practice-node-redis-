const path = require("path");
const dotenv = require("dotenv");
dotenv.config({ path: path.join(__dirname, "..", "..", "..", ".env") });
function loadConfig(env) {
  const PORT = Number(env.PORT ?? 3000);
  if (Number.isNaN(PORT) || PORT <= 0) throw new Error("PORT must be a positive number");
  return Object.freeze({
    port: PORT,
    nodeEnv: env.NODE_ENV || "development",
    appName: env.APP_NAME || "node-practice",
    isProduction: env.NODE_ENV === "production",
  });
}
const config = loadConfig(process.env);
console.log("loaded config:", config);
console.log("raw env PORT (string):", process.env.PORT, "| converted (number):", config.port);
console.log("if PORT bad, startup throws immediately instead of failing mysteriously later.");
