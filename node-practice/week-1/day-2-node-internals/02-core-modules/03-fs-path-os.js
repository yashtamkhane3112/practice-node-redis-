const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");
const os = require("os");
const dir = path.join(os.tmpdir(), "node-practice-day2");
const file = path.join(dir, "employees.json");
const employees = [
  { id: 1, name: "Amit", salary: 40000 },
  { id: 2, name: "Neha", salary: 60000 },
];
(async () => {
  console.log("home:", os.homedir(), "| tmpdir:", os.tmpdir(), "| sep:", path.sep);
  console.log("join:", path.join(dir, "employees.json"));
  console.log("parsed:", path.parse(file));
  await fsp.mkdir(dir, { recursive: true });
  await fsp.writeFile(file, JSON.stringify(employees, null, 2), "utf8");
  console.log("wrote:", file);
  fs.readFile(file, "utf8", (error, data) => {
    if (error) return console.error(error);
    console.log("callback readFile ->", JSON.parse(data).length, "employees");
  });
  const data = JSON.parse(await fsp.readFile(file, "utf8"));
  console.log("promise readFile ->", data.map((e) => e.name).join(", "));
  await fsp.appendFile(file, "\n", "utf8");
  console.log("dir entries:", await fsp.readdir(dir));
  const stat = await fsp.stat(file);
  console.log("size bytes:", stat.size, "| modified:", stat.mtime.toISOString());
  console.log("exists:", await fsp.access(file).then(() => true).catch(() => false));
})();
