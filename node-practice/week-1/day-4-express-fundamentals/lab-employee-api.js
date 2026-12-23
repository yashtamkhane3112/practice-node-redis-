const express = require("express");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
let nextId = 1;
const employees = [];
function findEmployee(id) {
  return employees.find((e) => e.id === Number(id));
}
function validateEmployeeBody(body, { partial = false } = {}) {
  const errors = [];
  if (!partial || body.name !== undefined) {
    if (!body.name || typeof body.name !== "string") errors.push("name is required (string)");
  }
  if (!partial || body.salary !== undefined) {
    if (body.salary === undefined || Number.isNaN(Number(body.salary))) errors.push("salary is required (number)");
  }
  return errors;
}
app.post("/api/v1/employees", (req, res) => {
  const errors = validateEmployeeBody(req.body);
  if (errors.length) return res.status(400).json({ success: false, message: "Validation failed", errors });
  const emp = {
    id: nextId++,
    name: req.body.name.trim(),
    department: req.body.department || "General",
    salary: Number(req.body.salary),
    createdAt: new Date().toISOString(),
  };
  employees.push(emp);
  res.status(201).json({ success: true, message: "Employee created", data: emp });
});
app.get("/api/v1/employees", (req, res) => {
  res.status(200).json({ success: true, count: employees.length, data: employees });
});
app.get("/api/v1/employees/:id", (req, res) => {
  const emp = findEmployee(req.params.id);
  if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
  res.status(200).json({ success: true, data: emp });
});
app.put("/api/v1/employees/:id", (req, res) => {
  const emp = findEmployee(req.params.id);
  if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
  const errors = validateEmployeeBody(req.body); // PUT = full replacement, all fields required
  if (errors.length) return res.status(400).json({ success: false, message: "Validation failed", errors });
  emp.name = req.body.name.trim();
  emp.department = req.body.department || "General";
  emp.salary = Number(req.body.salary);
  res.status(200).json({ success: true, message: "Employee replaced", data: emp });
});
app.patch("/api/v1/employees/:id", (req, res) => {
  const emp = findEmployee(req.params.id);
  if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
  const errors = validateEmployeeBody(req.body, { partial: true });
  if (errors.length) return res.status(400).json({ success: false, message: "Validation failed", errors });
  if (req.body.name !== undefined) emp.name = req.body.name.trim();
  if (req.body.department !== undefined) emp.department = req.body.department;
  if (req.body.salary !== undefined) emp.salary = Number(req.body.salary);
  res.status(200).json({ success: true, message: "Employee updated", data: emp });
});
app.delete("/api/v1/employees/:id", (req, res) => {
  const idx = employees.findIndex((e) => e.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: "Employee not found" });
  const [removed] = employees.splice(idx, 1);
  res.status(200).json({ success: true, message: "Employee deleted", data: removed });
});
app.use((req, res) => res.status(404).json({ success: false, message: `Route ${req.method} ${req.url} not found` }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => res.status(500).json({ success: false, message: "Internal server error" }));
app.listen(3408, () => console.log("Day 4 lab Employee API on http://localhost:3408/api/v1/employees"));
