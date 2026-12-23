const { DEPARTMENT_SORTABLE_FIELDS, MAX_PAGE_LIMIT, DEFAULT_PAGE, DEFAULT_LIMIT } = require("../../constants");
function httpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}
class DepartmentService {
  constructor(departmentRepository, employeeRepository) {
    this.repo = departmentRepository;
    this.employeeRepo = employeeRepository;
  }
  async list(query = {}) {
    const page = Math.max(1, Number(query.page) || DEFAULT_PAGE);
    const limit = Math.min(MAX_PAGE_LIMIT, Math.max(1, Number(query.limit) || DEFAULT_LIMIT));
    const sortField = DEPARTMENT_SORTABLE_FIELDS.includes(query.sort) ? query.sort : "id";
    const dir = String(query.order).toUpperCase() === "ASC" ? 1 : -1;
    let rows = await this.repo.findAll();
    if (query.search) {
      const term = String(query.search).toLowerCase();
      rows = rows.filter((d) => d.name.toLowerCase().includes(term));
    }
    rows.sort((a, b) => (a[sortField] < b[sortField] ? -dir : a[sortField] > b[sortField] ? dir : 0));
    const total = rows.length;
    const start = (page - 1) * limit;
    return { items: rows.slice(start, start + limit), pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }
  async getById(id) {
    const dept = await this.repo.findById(id);
    if (!dept) throw httpError(404, "Department not found");
    return dept;
  }
  async register({ name }) {
    if (await this.repo.findByName(name)) throw httpError(409, "Department name already exists");
    return this.repo.insert({ name: name.trim(), createdAt: new Date().toISOString() });
  }
  async update(id, changes, { partial = false } = {}) {
    const existing = await this.repo.findById(id);
    if (!existing) throw httpError(404, "Department not found");
    if (!partial || changes.name !== undefined) {
      const clash = await this.repo.findByName(changes.name);
      if (clash && clash.id !== existing.id) throw httpError(409, "Department name already exists");
      existing.name = String(changes.name).trim();
      return this.repo.update(id, { name: existing.name });
    }
    return existing;
  }
  async remove(id) {
    const existing = await this.repo.findById(id);
    if (!existing) throw httpError(404, "Department not found");
    const employeesInDept = await this.employeeRepo.countByDepartmentId(id);
    if (employeesInDept > 0) {
      throw httpError(409, `Cannot delete department with ${employeesInDept} employee(s) — reassign or delete them first`);
    }
    return this.repo.remove(id);
  }
}
module.exports = DepartmentService;
