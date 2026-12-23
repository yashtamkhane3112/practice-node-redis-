const { SORTABLE_FIELDS, MAX_PAGE_LIMIT, DEFAULT_PAGE, DEFAULT_LIMIT } = require("../../constants");
function httpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}
// DTO: whitelist the fields that leave the backend
function toEmployeeDTO(record) {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    department: record.department,
    salary: record.salary,
    createdAt: record.createdAt,
  };
}
class EmployeeService {
  constructor(repository) {
    this.repo = repository;
  }
  async list(query = {}) {
    const page = Math.max(1, Number(query.page) || DEFAULT_PAGE);
    const limit = Math.min(MAX_PAGE_LIMIT, Math.max(1, Number(query.limit) || DEFAULT_LIMIT));
    const sortField = SORTABLE_FIELDS.includes(query.sort) ? query.sort : "createdAt";
    const dir = String(query.order).toUpperCase() === "ASC" ? 1 : -1;
    let rows = await this.repo.findAll();
    if (query.search) {
      const term = String(query.search).toLowerCase();
      rows = rows.filter((e) => [e.name, e.email, e.department].some((f) => String(f).toLowerCase().includes(term)));
    }
    if (query.department) rows = rows.filter((e) => e.department === query.department);
    rows.sort((a, b) => (a[sortField] < b[sortField] ? -dir : a[sortField] > b[sortField] ? dir : 0));
    const total = rows.length;
    const start = (page - 1) * limit;
    return {
      items: rows.slice(start, start + limit).map(toEmployeeDTO),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }
  async getById(id) {
    const emp = await this.repo.findById(id);
    if (!emp) throw httpError(404, "Employee not found");
    return toEmployeeDTO(emp);
  }
  async register(input) {
    if (await this.repo.findByEmail(input.email)) throw httpError(409, "Email already registered");
    const created = await this.repo.insert({
      name: input.name.trim(),
      email: input.email,
      department: input.department || "General",
      salary: Number(input.salary),
      createdAt: new Date().toISOString(),
    });
    return toEmployeeDTO(created);
  }
  async update(id, changes, { partial = false } = {}) {
    const existing = await this.repo.findById(id);
    if (!existing) throw httpError(404, "Employee not found");
    const data = {};
    if (!partial || changes.name !== undefined) data.name = String(changes.name).trim();
    if (!partial || changes.email !== undefined) data.email = changes.email;
    if (!partial || changes.salary !== undefined) data.salary = Number(changes.salary);
    if (!partial || changes.department !== undefined) data.department = changes.department || "General";
    if (data.email && data.email !== existing.email && (await this.repo.findByEmail(data.email))) {
      throw httpError(409, "Email already registered");
    }
    return toEmployeeDTO(await this.repo.update(id, data));
  }
  async remove(id) {
    const removed = await this.repo.remove(id);
    if (!removed) throw httpError(404, "Employee not found");
    return toEmployeeDTO(removed);
  }
}
module.exports = EmployeeService;
