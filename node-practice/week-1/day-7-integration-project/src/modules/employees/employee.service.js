const { EMPLOYEE_SORTABLE_FIELDS, MAX_PAGE_LIMIT, DEFAULT_PAGE, DEFAULT_LIMIT } = require("../../constants");
function httpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}
class EmployeeService {
  constructor(employeeRepository, departmentRepository) {
    this.repo = employeeRepository;
    this.departmentRepo = departmentRepository;
  }
  async _departmentNameMap() {
    const departments = await this.departmentRepo.findAll();
    return new Map(departments.map((d) => [d.id, d.name]));
  }
  _toDTO(record, departmentNames) {
    return {
      id: record.id,
      name: record.name,
      email: record.email,
      departmentId: record.departmentId ?? null,
      department: record.departmentId ? (departmentNames.get(record.departmentId) ?? null) : null,
      salary: record.salary,
      createdAt: record.createdAt,
    };
  }
  async _assertDepartmentExists(departmentId) {
    if (departmentId === undefined || departmentId === null) return;
    if (!(await this.departmentRepo.findById(departmentId))) {
      throw httpError(404, `Department ${departmentId} not found`);
    }
  }
  async list(query = {}) {
    const page = Math.max(1, Number(query.page) || DEFAULT_PAGE);
    const limit = Math.min(MAX_PAGE_LIMIT, Math.max(1, Number(query.limit) || DEFAULT_LIMIT));
    const sortField = EMPLOYEE_SORTABLE_FIELDS.includes(query.sort) ? query.sort : "createdAt";
    const dir = String(query.order).toUpperCase() === "ASC" ? 1 : -1;
    const departmentNames = await this._departmentNameMap();
    let rows = await this.repo.findAll();
    if (query.search) {
      const term = String(query.search).toLowerCase();
      rows = rows.filter((e) =>
        [e.name, e.email, departmentNames.get(e.departmentId) ?? ""].some((f) => String(f).toLowerCase().includes(term)),
      );
    }
    if (query.departmentId) rows = rows.filter((e) => e.departmentId === Number(query.departmentId));
    if (query.department) {
      rows = rows.filter((e) => (departmentNames.get(e.departmentId) ?? "") === query.department);
    }
    if (query.minSalary) rows = rows.filter((e) => e.salary >= Number(query.minSalary));
    if (query.maxSalary) rows = rows.filter((e) => e.salary <= Number(query.maxSalary));
    if (query.fromDate) rows = rows.filter((e) => e.createdAt.slice(0, 10) >= query.fromDate);
    if (query.toDate) rows = rows.filter((e) => e.createdAt.slice(0, 10) <= query.toDate);
    rows.sort((a, b) => (a[sortField] < b[sortField] ? -dir : a[sortField] > b[sortField] ? dir : 0));
    const total = rows.length;
    const start = (page - 1) * limit;
    return {
      items: rows.slice(start, start + limit).map((r) => this._toDTO(r, departmentNames)),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }
  async getById(id) {
    const emp = await this.repo.findById(id);
    if (!emp) throw httpError(404, "Employee not found");
    return this._toDTO(emp, await this._departmentNameMap());
  }
  async register(input) {
    if (await this.repo.findByEmail(input.email)) throw httpError(409, "Email already registered");
    await this._assertDepartmentExists(input.departmentId);
    const created = await this.repo.insert({
      name: input.name.trim(),
      email: input.email,
      departmentId: input.departmentId ? Number(input.departmentId) : null,
      salary: Number(input.salary),
      createdAt: new Date().toISOString(),
    });
    return this._toDTO(created, await this._departmentNameMap());
  }
  async update(id, changes, { partial = false } = {}) {
    const existing = await this.repo.findById(id);
    if (!existing) throw httpError(404, "Employee not found");
    const data = {};
    if (!partial || changes.name !== undefined) data.name = String(changes.name).trim();
    if (!partial || changes.email !== undefined) data.email = changes.email;
    if (!partial || changes.salary !== undefined) data.salary = Number(changes.salary);
    if (!partial || changes.departmentId !== undefined || !partial) {
      data.departmentId = changes.departmentId ? Number(changes.departmentId) : null;
    }
    if (data.email && data.email !== existing.email && (await this.repo.findByEmail(data.email))) {
      throw httpError(409, "Email already registered");
    }
    await this._assertDepartmentExists(data.departmentId);
    return this._toDTO(await this.repo.update(id, data), await this._departmentNameMap());
  }
  async remove(id) {
    const removed = await this.repo.remove(id);
    if (!removed) throw httpError(404, "Employee not found");
    return this._toDTO(removed, await this._departmentNameMap());
  }
}
module.exports = EmployeeService;
