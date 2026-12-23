const express = require("express");
const app = express();
app.use(express.json());
let nextId = 1;
const employees = [];
const MAX_BULK = 100;
function validateItem(item) {
  const errors = [];
  if (!item.name || typeof item.name !== "string") errors.push("name required");
  if (item.salary === undefined || Number.isNaN(Number(item.salary))) errors.push("salary required (number)");
  return errors;
}
app.post("/api/v1/employees/bulk", (req, res) => {
  const items = req.body.items;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: "items must be a non-empty array" });
  }
  if (items.length > MAX_BULK) {
    return res.status(400).json({ success: false, message: `Max ${MAX_BULK} items per request` });
  }
  // Per-item outcome list instead of all-or-nothing: client sees exactly what happened
  const results = items.map((item, index) => {
    const errors = validateItem(item);
    if (errors.length) return { index, status: "rejected", errors };
    const emp = { id: nextId++, name: item.name.trim(), department: item.department || "General", salary: Number(item.salary) };
    employees.push(emp);
    return { index, status: "created", data: emp };
  });
  const created = results.filter((r) => r.status === "created").length;
  res.status(201).json({ success: true, message: `Created ${created}/${items.length}`, data: results });
});
app.delete("/api/v1/employees/bulk", (req, res) => {
  const ids = req.body.ids;
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ success: false, message: "ids must be a non-empty array" });
  }
  const results = ids.map((id) => {
    const idx = employees.findIndex((e) => e.id === Number(id));
    if (idx === -1) return { id, status: "not_found" };
    const [removed] = employees.splice(idx, 1);
    return { id, status: "deleted", data: removed };
  });
  res.json({ success: true, data: results });
});
app.get("/api/v1/employees", (req, res) => res.json({ success: true, count: employees.length, data: employees }));
app.listen(3508, () => console.log("Day 5.4 bulk API on http://localhost:3508/api/v1/employees"));
