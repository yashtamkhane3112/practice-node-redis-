const express = require("express");
const app = express();
const employees = [
  { id: 1, name: "Amit", salary: 40000 },
  { id: 2, name: "Neha", salary: 60000 },
];
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Express basics server" });
});
// Route parameter: :id captures ONE path segment -> req.params.id (always a STRING)
app.get("/employees/:id", (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
  res.status(200).json({ success: true, data: emp, verbose: req.query.verbose === "true" });
});
app.get("/employees", (req, res) => {
  const minSalary = Number(req.query.minSalary ?? 0);
  res.status(200).json({ success: true, data: employees.filter((e) => e.salary >= minSalary) });
});
app.listen(3404, () => console.log("Day 4.1 on http://localhost:3404  (try /employees/2?verbose=true)"));
