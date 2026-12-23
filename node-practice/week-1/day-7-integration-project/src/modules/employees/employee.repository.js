const db = require("../../database/inMemoryDb");
class EmployeeRepository {
  async findAll() { return db.employees.map((e) => ({ ...e })); }
  async findById(id) {
    const emp = db.employees.find((e) => e.id === Number(id));
    return emp ? { ...emp } : null;
  }
  async findByEmail(email) {
    const emp = db.employees.find((e) => e.email === email);
    return emp ? { ...emp } : null;
  }
  async countByDepartmentId(departmentId) {
    return db.employees.filter((e) => e.departmentId === Number(departmentId)).length;
  }
  async insert(data) {
    const emp = { id: db.nextEmployeeId++, ...data };
    db.employees.push(emp);
    return { ...emp };
  }
  async update(id, changes) {
    const emp = db.employees.find((e) => e.id === Number(id));
    if (!emp) return null;
    Object.assign(emp, changes);
    return { ...emp };
  }
  async remove(id) {
    const idx = db.employees.findIndex((e) => e.id === Number(id));
    if (idx === -1) return null;
    const [removed] = db.employees.splice(idx, 1);
    return { ...removed };
  }
}
module.exports = EmployeeRepository;
