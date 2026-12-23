const express = require("express");
const app = express();
app.use(express.json());
const sendSuccess = (res, { status = 200, data, message, pagination } = {}) => {
  const body = { success: true, ...(message && { message }), data };
  if (pagination) body.pagination = pagination;
  return res.status(status).json(body);
};
const sendError = (res, { status = 400, message, errors } = {}) => {
  return res.status(status).json({ success: false, message, ...(errors && { errors }) });
};
const employees = [{ id: 1, name: "Amit", salary: 40000 }];
app.get("/api/v1/employees", (req, res) => sendSuccess(res, { data: employees }));
app.get("/api/v2/employees", (req, res) =>
  sendSuccess(res, { data: employees.map((e) => ({ ...e, fullSalary: e.salary })) }),
);
app.put("/api/v1/employees/:id", (req, res) => {
  const emp = employees.find((e) => e.id === Number(req.params.id));
  if (!emp) return sendError(res, { status: 404, message: "Employee not found" });
  Object.assign(emp, { name: req.body.name, salary: Number(req.body.salary) });
  sendSuccess(res, { data: emp, message: "Replaced (safe to retry)" });
});
app.post("/api/v1/employees", (req, res) => {
  const emp = { id: employees.length + 1, name: req.body.name, salary: Number(req.body.salary) };
  employees.push(emp);
  sendSuccess(res, { status: 201, data: emp, message: "Created" });
});
app.listen(3505, () => console.log("Day 5.1 on http://localhost:3505/api/v1/employees"));
