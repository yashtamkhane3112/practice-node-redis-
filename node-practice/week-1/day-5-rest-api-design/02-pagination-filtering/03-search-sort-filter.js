const employees = [
  { id: 1, name: "Amit Sharma", email: "amit@corp.com", department: "IT", salary: 40000, createdAt: "2026-01-05" },
  { id: 2, name: "Neha Patel", email: "neha@corp.com", department: "HR", salary: 60000, createdAt: "2026-02-11" },
  { id: 3, name: "Rahul Verma", email: "rahul@corp.com", department: "IT", salary: 50000, createdAt: "2026-03-02" },
  { id: 4, name: "Priya Nair", email: "priya@corp.com", department: "Finance", salary: 45000, createdAt: "2026-03-20" },
];
const SORTABLE_FIELDS = ["salary", "name", "createdAt", "id"]; // whitelist!
function queryEmployees(rows, q = {}) {
  let result = [...rows];
  if (q.search) {
    const term = String(q.search).toLowerCase();
    result = result.filter((e) =>
      [e.name, e.email, e.department].some((field) => field.toLowerCase().includes(term)),
    );
  }
  if (q.department) result = result.filter((e) => e.department === q.department);
  if (q.minSalary) result = result.filter((e) => e.salary >= Number(q.minSalary));
  if (q.maxSalary) result = result.filter((e) => e.salary <= Number(q.maxSalary));
  if (q.fromDate) result = result.filter((e) => e.createdAt >= q.fromDate);
  if (q.toDate) result = result.filter((e) => e.createdAt <= q.toDate);
  const sortField = SORTABLE_FIELDS.includes(q.sort) ? q.sort : "createdAt";
  const dir = String(q.order).toUpperCase() === "ASC" ? 1 : -1;
  result.sort((a, b) => {
    if (a[sortField] < b[sortField]) return -dir;
    if (a[sortField] > b[sortField]) return dir;
    return 0;
  });
  return result;
}
const show = (label, q) => console.log(label, queryEmployees(employees, q).map((e) => e.name));
show("search 'it' (name/email/dept):", { search: "it" });
show("department=IT:                ", { department: "IT" });
show("salary between 45k-55k:       ", { minSalary: 45000, maxSalary: 55000 });
show("created in March 2026:        ", { fromDate: "2026-03-01", toDate: "2026-03-31" });
show("sort salary ASC:              ", { sort: "salary", order: "ASC" });
show("sort salary DESC:             ", { sort: "salary", order: "DESC" });
show("sort 'evil; DROP TABLE' ->    ", { sort: "salary; DROP TABLE employees", order: "DESC" });
