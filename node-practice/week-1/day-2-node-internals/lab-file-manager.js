const fs = require("fs/promises");
const path = require("path");
const os = require("os");
const http = require("http");
const { EventEmitter } = require("events");
const { pipeline } = require("stream/promises");
const { createReadStream, createWriteStream } = require("fs");
const dataDir = path.join(os.tmpdir(), "node-practice-day2-lab");
const dataFile = path.join(dataDir, "employees.json");
class NotificationService extends EventEmitter {}
const notifier = new NotificationService();
notifier.on("employee:created", (emp) => console.log(`[NOTIFY] welcome email -> ${emp.name}`));
notifier.on("data:saved", (file) => console.log(`[NOTIFY] data saved to ${file}`));
async function readEmployees() {
  try {
    return JSON.parse(await fs.readFile(dataFile, "utf8"));
  } catch {
    return [];
  }
}
async function saveEmployees(employees) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(employees, null, 2), "utf8");
  notifier.emit("data:saved", dataFile);
}
async function copyLargeFile(src, dest) {
  await pipeline(createReadStream(src), createWriteStream(dest));
  console.log(`stream-copied ${src} -> ${dest}`);
}
async function startServer() {
  const server = http.createServer(async (req, res) => {
    const json = (status, obj) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(obj));
    };
    if (req.method === "GET" && req.url === "/employees") {
      return json(200, await readEmployees());
    }
    return json(404, { error: "Not found. Try GET /employees" });
  });
  server.listen(3209, () => console.log("Lab server: http://localhost:3209/employees (Ctrl+C to stop)"));
}
(async () => {
  const employees = await readEmployees();
  if (employees.length === 0) {
    employees.push({ id: 1, name: "Amit", salary: 40000 }, { id: 2, name: "Neha", salary: 60000 });
    await saveEmployees(employees);
    employees.forEach((e) => notifier.emit("employee:created", e));
  }
  console.log("employees in file:", employees.length);
  await copyLargeFile(dataFile, path.join(dataDir, "backup.json.txt"));
  await startServer();
})();
