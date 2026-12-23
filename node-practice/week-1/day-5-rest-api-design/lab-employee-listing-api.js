const express = require("express");
const app = express();
app.use(express.json());
const employees = [
  { id: 1, name: "Amit Sharma", email: "amit@corp.com", department: "IT", salary: 40000, createdAt: "2026-01-05" },
  { id: 2, name: "Neha Patel", email: "neha@corp.com", department: "HR", salary: 60000, createdAt: "2026-02-11" },
  { id: 3, name: "Rahul Verma", email: "rahul@corp.com", department: "IT", salary: 50000, createdAt: "2026-03-02" },
  { id: 4, name: "Priya Nair", email: "priya@corp.com", department: "Finance", salary: 45000, createdAt: "2026-03-20" },
  { id: 5, name: "Vikram Singh", email: "vikram@corp.com", department: "IT", salary: 70000, createdAt: "2026-04-01" },
];
const SORTABLE_FIELDS = ["salary", "name", "createdAt", "id"];
const MAX_LIMIT = 100;
app.get("/api/v1/employees", (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    department = "",
    sort = "createdAt",
    order = "DESC",
    fromDate = "",
    toDate = "",
    minSalary,
    maxSalary,
  } = req.query;
  // Validate & sanitize inputs (never trust the query string raw)
  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(MAX_LIMIT, Math.max(1, Number(limit) || 10));
  const sortField = SORTABLE_FIELDS.includes(sort) ? sort : "createdAt";
  const dir = String(order).toUpperCase() === "ASC" ? 1 : -1;
  let result = [...employees];
  if (search) {
    const term = String(search).toLowerCase();
    result = result.filter((e) => [e.name, e.email, e.department].some((f) => f.toLowerCase().includes(term)));
  }
  if (department) result = result.filter((e) => e.department === department);
  if (minSalary) result = result.filter((e) => e.salary >= Number(minSalary));
  if (maxSalary) result = result.filter((e) => e.salary <= Number(maxSalary));
  if (fromDate) result = result.filter((e) => e.createdAt >= fromDate);
  if (toDate) result = result.filter((e) => e.createdAt <= toDate);
  // Sort (DB: ORDER BY <whitelisted field> <ASC|DESC>)
  result.sort((a, b) => (a[sortField] < b[sortField] ? -dir : a[sortField] > b[sortField] ? dir : 0));
  // Paginate IN THE QUERY (DB: LIMIT limit OFFSET (page-1)*limit) — not fetch-all-then-slice
  const total = result.length;
  const start = (pageNum - 1) * limitNum;
  const data = result.slice(start, start + limitNum);
  res.json({
    success: true,
    data,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
      hasNextPage: pageNum * limitNum < total,
    },
  });
});
const openapiDoc = {
  openapi: "3.0.3",
  info: { title: "Employee Listing API (Day 5 lab)", version: "1.0.0" },
  paths: {
    "/api/v1/employees": {
      get: {
        summary: "List employees with pagination, search, filters, sorting",
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
          { name: "search", in: "query", schema: { type: "string" } },
          { name: "department", in: "query", schema: { type: "string" } },
          { name: "sort", in: "query", schema: { type: "string", enum: SORTABLE_FIELDS } },
          { name: "order", in: "query", schema: { type: "string", enum: ["ASC", "DESC"] } },
          { name: "fromDate", in: "query", schema: { type: "string", format: "date" } },
          { name: "toDate", in: "query", schema: { type: "string", format: "date" } },
        ],
        responses: { "200": { description: "Paginated employee list" } },
      },
    },
  },
};
app.get("/api/openapi.json", (req, res) => res.json(openapiDoc));
app.listen(3509, () => console.log("Day 5 lab on http://localhost:3509/api/v1/employees?page=1&limit=2&sort=salary&order=DESC"));
