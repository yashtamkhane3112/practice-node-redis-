class EmployeeRepository {
  constructor(seed = []) {
    this.rows = [...seed];
    this.nextId = seed.length + 1;
  }
  async findAll() { return this.rows.map((r) => ({ ...r })); }
  async findById(id) {
    const row = this.rows.find((r) => r.id === Number(id));
    return row ? { ...row } : null;
  }
  async findByEmail(email) {
    const row = this.rows.find((r) => r.email === email);
    return row ? { ...row } : null;
  }
  async insert(data) {
    const row = { id: this.nextId++, ...data };
    this.rows.push(row);
    return { ...row };
  }
}
class EmployeeService {
  constructor(repository) {
    this.repo = repository;
  }
  async register({ name, email, salary }) {
    if (await this.repo.findByEmail(email)) {
      const err = new Error("Email already registered");
      err.statusCode = 409;
      throw err;
    }
    if (salary < 0) {
      const err = new Error("Salary cannot be negative");
      err.statusCode = 400;
      throw err;
    }
    return this.repo.insert({ name, email, salary, createdAt: new Date().toISOString() });
  }
  async getOne(id) {
    const emp = await this.repo.findById(id);
    if (!emp) {
      const err = new Error("Employee not found");
      err.statusCode = 404;
      throw err;
    }
    return emp;
  }
}
function createEmployeeController(service) {
  return {
    async create(req, res) {
      try {
        const emp = await service.register(req.body);
        res.status(201).json({ success: true, data: emp });
      } catch (err) {
        res.status(err.statusCode || 500).json({ success: false, message: err.message });
      }
    },
    async show(req, res) {
      try {
        const emp = await service.getOne(req.params.id);
        res.status(200).json({ success: true, data: emp });
      } catch (err) {
        res.status(err.statusCode || 500).json({ success: false, message: err.message });
      }
    },
  };
}
(async () => {
  const repo = new EmployeeRepository();
  const service = new EmployeeService(repo);
  const controller = createEmployeeController(service);
  const fakeRes = () => ({
    statusCode: 200,
    status(c) { this.statusCode = c; return this; },
    json(body) { console.log(`-> ${this.statusCode}`, JSON.stringify(body)); return this; },
  });
  await controller.create({ body: { name: "Amit", email: "amit@corp.com", salary: 40000 } }, fakeRes());
  await controller.create({ body: { name: "Clone", email: "amit@corp.com", salary: 1 } }, fakeRes());
  await controller.show({ params: { id: 1 } }, fakeRes());
  await controller.show({ params: { id: 99 } }, fakeRes());
})();
