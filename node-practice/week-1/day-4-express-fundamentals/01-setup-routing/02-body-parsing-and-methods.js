const express = require("express");
const app = express();
// Built-in body-parsing middleware — must be registered BEFORE routes that read req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const employees = [{ id: 1, name: "Amit", salary: 40000 }];
let nextId = 2;
app.post("/employees", (req, res) => {
  const { name, salary } = req.body;
  if (!name || salary === undefined) {
    return res.status(400).json({ success: false, message: "name and salary are required" });
  }
  const emp = { id: nextId++, name, salary: Number(salary) };
  employees.push(emp);
  res.status(201).json({ success: true, data: emp });
});
app.patch("/employees/:id", (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  if (!emp) return res.status(404).json({ success: false, message: "Not found" });
  Object.assign(emp, req.body);
  res.json({ success: true, data: emp });
});
app.delete("/employees/:id", (req, res) => {
  const idx = employees.findIndex((e) => e.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: "Not found" });
  const [removed] = employees.splice(idx, 1);
  res.json({ success: true, data: removed, message: "Deleted" });
});
app.get("/employees", (req, res) => res.json({ success: true, data: employees }));
app.listen(3405, () => console.log("Day 4.2 on http://localhost:3405"));
