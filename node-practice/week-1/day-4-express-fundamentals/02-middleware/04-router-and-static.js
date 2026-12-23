const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
const departmentsRouter = express.Router();
const departments = [
  { id: 1, name: "IT" },
  { id: 2, name: "HR" },
];
departmentsRouter.get("/", (req, res) => res.json({ success: true, data: departments }));
departmentsRouter.get("/:id", (req, res) => {
  const dept = departments.find((d) => d.id === Number(req.params.id));
  if (!dept) return res.status(404).json({ success: false, message: "Department not found" });
  res.json({ success: true, data: dept });
});
const employeesRouter = express.Router();
employeesRouter.get("/", (req, res) => res.json({ success: true, data: [] }));
employeesRouter.get("/health", (req, res) => res.json({ success: true, service: "employees" }));
app.use("/api/v1/departments", departmentsRouter);
app.use("/api/v1/employees", employeesRouter);
app.use(express.static(path.join(__dirname, "..", "public")));
app.listen(3407, () => console.log("Day 4.4 on http://localhost:3407  (static / + /api/v1/departments)"));
