const fs = require("fs");
const os = require("os");
const path = require("path");
console.log("runtime:", process.version, "| platform:", os.platform(), "| cpus:", os.cpus().length);
const tmpFile = path.join(os.tmpdir(), "node-practice-employees.json");
fs.writeFileSync(tmpFile, JSON.stringify([{ id: 1, name: "Amit" }], null, 2));
console.log("1. before async readFile — stack is free to keep going");
fs.readFile(tmpFile, "utf8", (err, data) => {
  console.log("3. callback after readFile — parsed:", JSON.parse(data));
});
console.log("2. after calling readFile — this printed BEFORE the callback");
function busyWork(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) { /* spin: this IS blocking the event loop */ }
}
async function timingDemo() {
  let t0 = Date.now();
  await new Promise((r) => setTimeout(r, 50));
  console.log(`setTimeout(50): ${Date.now() - t0}ms — other callbacks could run during this`);
  t0 = Date.now();
  busyWork(50);
  console.log(`busyWork(50) sync: ${Date.now() - t0}ms — event loop was frozen meanwhile`);
}
timingDemo();
console.log("cleanup path:", tmpFile);
