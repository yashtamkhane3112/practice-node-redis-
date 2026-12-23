module.exports = {
  departments: [
    { id: 1, name: "IT", createdAt: "2026-01-01T00:00:00.000Z" },
    { id: 2, name: "HR", createdAt: "2026-01-01T00:00:00.000Z" },
    { id: 3, name: "Finance", createdAt: "2026-01-01T00:00:00.000Z" },
  ],
  employees: [
    { id: 1, name: "Amit Sharma", email: "amit@corp.com", departmentId: 1, salary: 40000, createdAt: "2026-01-05T00:00:00.000Z" },
    { id: 2, name: "Neha Patel", email: "neha@corp.com", departmentId: 2, salary: 60000, createdAt: "2026-02-11T00:00:00.000Z" },
    { id: 3, name: "Rahul Verma", email: "rahul@corp.com", departmentId: 1, salary: 50000, createdAt: "2026-03-02T00:00:00.000Z" },
    { id: 4, name: "Priya Nair", email: "priya@corp.com", departmentId: 3, salary: 45000, createdAt: "2026-03-20T00:00:00.000Z" },
  ],
  nextDepartmentId: 4,
  nextEmployeeId: 5,
};
