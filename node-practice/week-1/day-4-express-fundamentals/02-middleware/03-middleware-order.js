const express = require("express");
const app = express();
// 1) Application-level middleware: runs for EVERY request, in this order
app.use((req, res, next) => {
  console.log(`[1 app-logger] ${req.method} ${req.originalUrl}`);
  req.requestId = crypto.randomUUID();
  next();
});
app.use(express.json());
const router = express.Router();
router.use((req, res, next) => {
  console.log("[2 router-level] protecting /api routes");
  if (req.get("x-api-key") !== "secret") {
    return res.status(401).json({ success: false, message: "Missing/invalid x-api-key header" });
  }
  next();
});
router.get("/employees", (req, res) => {
  console.log("[3 handler] sending employees, requestId =", req.requestId);
  res.json({ success: true, requestId: req.requestId, data: [{ id: 1, name: "Amit" }] });
});
app.use("/api", router);
app.get("/", (req, res) => res.json({ success: true, message: "Public route — no api key needed" }));
app.get("/boom", (req, res, next) => next(new Error("something broke on purpose")));
// 5) Error-handling middleware MUST have 4 parameters and be registered last
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("[error middleware]", err.message);
  res.status(500).json({ success: false, message: "Internal server error" });
});
app.listen(3406, () => {
  console.log("Day 4.3 on http://localhost:3406");
  console.log("  public:  GET /");
  console.log("  guarded: GET /api/employees -H \"x-api-key: secret\"");
  console.log("  error:   GET /boom");
});
