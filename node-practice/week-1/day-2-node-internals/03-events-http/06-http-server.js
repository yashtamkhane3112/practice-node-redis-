const http = require("http");
const { URL } = require("url");
const employees = [
  { id: 1, name: "Amit", salary: 40000 },
  { id: 2, name: "Neha", salary: 60000 },
];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const sendJson = (status, obj) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(obj));
  };
  if (req.method === "GET" && url.pathname === "/") {
    return sendJson(200, { message: "Raw http server", routes: ["/employees", "/employees/:id"] });
  }
  if (req.method === "GET" && url.pathname === "/employees") {
    const minSalary = Number(url.searchParams.get("minSalary") ?? 0);
    return sendJson(200, employees.filter((e) => e.salary >= minSalary));
  }
  const match = url.pathname.match(/^\/employees\/(\d+)$/);
  if (req.method === "GET" && match) {
    const emp = employees.find((e) => e.id === Number(match[1]));
    return emp ? sendJson(200, emp) : sendJson(404, { error: "Employee not found" });
  }
  return sendJson(404, { error: `No route for ${req.method} ${url.pathname}` });
});
server.listen(3202, () => {
  console.log("Raw HTTP server on http://localhost:3202");
  console.log("Try: /employees  ·  /employees/2  ·  /employees?minSalary=50000");
});
