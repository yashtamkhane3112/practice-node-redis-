const app = require("./app");
const config = require("./config");
app.listen(config.port, () => {
  console.log(`${config.appName} listening on http://localhost:${config.port} (env=${config.nodeEnv})`);
  console.log(`  API:    /api/v1/employees  ·  /api/v1/departments`);
  console.log(`  Docs:   /api/docs  ·  /api/openapi.json`);
});
