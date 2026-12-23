const db = require("../../database/inMemoryDb");
class DepartmentRepository {
  async findAll() { return db.departments.map((d) => ({ ...d })); }
  async findById(id) {
    const dept = db.departments.find((d) => d.id === Number(id));
    return dept ? { ...dept } : null;
  }
  async findByName(name) {
    const dept = db.departments.find((d) => d.name.toLowerCase() === String(name).toLowerCase());
    return dept ? { ...dept } : null;
  }
  async insert(data) {
    const dept = { id: db.nextDepartmentId++, ...data };
    db.departments.push(dept);
    return { ...dept };
  }
  async update(id, changes) {
    const dept = db.departments.find((d) => d.id === Number(id));
    if (!dept) return null;
    Object.assign(dept, changes);
    return { ...dept };
  }
  async remove(id) {
    const idx = db.departments.findIndex((d) => d.id === Number(id));
    if (idx === -1) return null;
    const [removed] = db.departments.splice(idx, 1);
    return { ...removed };
  }
}
module.exports = DepartmentRepository;
