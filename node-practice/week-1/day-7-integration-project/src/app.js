const express = require("express");
const requestLogger = require("./middlewares/logger");
const { notFound, errorHandler } = require("./middlewares/errorHandler");
const routes = require("./routes");
const openapiDoc = require("./docs/openapi");
const config = require("./config");
const app = express();
app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/health", (req, res) => res.json({ success: true, status: "ok", env: config.nodeEnv }));
app.get("/api/openapi.json", (req, res) => res.json(openapiDoc));
app.get("/api/docs", (req, res) => {
  res
    .type("html")
    .send(`<!doctype html><title>${config.appName} — API docs</title>
<h1>${config.appName}</h1>
<p>OpenAPI JSON: <a href="/api/openapi.json">/api/openapi.json</a> (load it in Swagger UI / Postman).</p>
<p>Endpoints: <code>GET/POST /api/v1/employees</code>, <code>GET/PUT/PATCH/DELETE /api/v1/employees/:id</code>, and the same for <code>/departments</code>.</p>`);
});
app.use("/api/v1", routes);
app.use(notFound);
app.use(errorHandler);
module.exports = app;
