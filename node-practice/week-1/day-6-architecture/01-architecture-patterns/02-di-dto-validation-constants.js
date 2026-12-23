const DEPARTMENTS = Object.freeze({ IT: "IT", HR: "HR", FINANCE: "Finance" });
const SORTABLE_FIELDS = Object.freeze(["salary", "name", "createdAt", "id"]);
const MAX_PAGE_LIMIT = 100;
function validateEmployeeInput(body, { partial = false } = {}) {
  const errors = [];
  const required = (field) => !partial || body[field] !== undefined;
  if (required("name") && (typeof body.name !== "string" || body.name.trim() === "")) {
    errors.push("name is required");
  }
  if (required("email") && !/^\S+@\S+\.\S+$/.test(body.email ?? "")) {
    errors.push("a valid email is required");
  }
  if (required("salary") && (Number.isNaN(Number(body.salary)) || Number(body.salary) < 0)) {
    errors.push("salary must be a non-negative number");
  }
  if (body.department !== undefined && !Object.values(DEPARTMENTS).includes(body.department)) {
    errors.push(`department must be one of: ${Object.values(DEPARTMENTS).join(", ")}`);
  }
  return errors;
}
function toEmployeeDTO(record) {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    department: record.department,
    salary: record.salary,
    createdAt: record.createdAt,
    // passwordHash intentionally omitted — a DTO is a whitelist, not a blacklist
  };
}
class InMemoryEmployeeRepository {
  constructor() { this.rows = []; }
  async insert(data) { const r = { id: 1, ...data }; this.rows.push(r); return r; }
}
class FakeRepositoryForTests { // same interface, zero storage — used in demos/tests
  async insert(data) { return { id: 999, ...data }; }
}
class EmployeeService {
  constructor(repository) { this.repo = repository; }
  async register(input) {
    const dto = toEmployeeDTO(await this.repo.insert({ ...input, passwordHash: "hidden!" }));
    return dto;
  }
}
(async () => {
  console.log("valid input errors:  ", validateEmployeeInput({ name: "Amit", email: "a@b.com", salary: 40000, department: DEPARTMENTS.IT }));
  console.log("invalid input errors:", validateEmployeeInput({ email: "nope", salary: -5, department: "Space" }));
  const prodService = new EmployeeService(new InMemoryEmployeeRepository());
  const testService = new EmployeeService(new FakeRepositoryForTests());
  const input = { name: "Neha", email: "neha@corp.com", salary: 60000, department: "IT" };
  console.log("prod DI:", await prodService.register(input));
  console.log("fake DI:", await testService.register(input));
  try { DEPARTMENTS.IT = "Hacked"; } catch { /* ignored */ }
  console.log("DEPARTMENTS.IT still:", DEPARTMENTS.IT);
  console.log("allowed sort fields:", SORTABLE_FIELDS, "| max limit:", MAX_PAGE_LIMIT);
})();
// Circular dependency prevention (concept): if module A requires B and B
// Fix: depend on a LOWER layer — routes -> controllers -> services ->
// repositories -> database. Lower layers never import upper layers.
