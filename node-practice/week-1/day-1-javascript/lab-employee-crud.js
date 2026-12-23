const delay = (ms) => new Promise((r) => setTimeout(r, ms));
function createEmployeeStore(seed = []) {
  const employees = [...seed];
  let nextId = seed.length + 1;
  return {
    async create({ name, salary }) {
      await delay(5);
      const emp = { id: nextId++, name, salary };
      employees.push(emp);
      return { ...emp };
    },
    async getAll() {
      await delay(5);
      return employees.map((e) => ({ ...e }));
    },
    async getById(id) {
      await delay(5);
      const emp = employees.find((e) => e.id === id);
      if (!emp) throw new Error(`Employee ${id} not found`);
      return { ...emp };
    },
    async update(id, changes) {
      await delay(5);
      const emp = employees.find((e) => e.id === id);
      if (!emp) throw new Error(`Employee ${id} not found`);
      Object.assign(emp, changes); // mutates the stored object deliberately here
      return { ...emp };
    },
    async remove(id) {
      await delay(5);
      const idx = employees.findIndex((e) => e.id === id);
      if (idx === -1) throw new Error(`Employee ${id} not found`);
      return employees.splice(idx, 1)[0];
    },
  };
}
async function main() {
  const store = createEmployeeStore([
    { id: 1, name: "Amit", salary: 40000 },
    { id: 2, name: "Rahul", salary: 50000 },
  ]);
  console.log("CREATE:", await store.create({ name: "Neha", salary: 60000 }));
  console.log("READ all:", await store.getAll());
  console.log("UPDATE:", await store.update(1, { salary: 45000 }));
  const [one, two] = await Promise.all([store.getById(1), store.getById(2)]);
  console.log("Promise.all fetch:", one.name, "+", two.name);
  console.log("DELETE:", await store.remove(2));
  console.log("READ all after delete:", await store.getAll());
  try {
    await store.getById(999);
  } catch (e) {
    console.log("missing id handled:", e.message);
  }
}
main();
