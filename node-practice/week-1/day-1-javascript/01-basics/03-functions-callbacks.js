console.log(greet("Amit"));
function greet(name) {
  return `Hello, ${name}`;
}
const add = (a, b) => a + b;
console.log("arrow add:", add(2, 3));
const employee = {
  name: "Neha",
  whoAmI() {
    return this.name;
  },
  whoAmIArrowWrap() {
    const inner = () => this.name;
    return inner();
  },
};
console.log("method this:      ", employee.whoAmI());
console.log("arrow captures this:", employee.whoAmIArrowWrap());
// Detached regular function loses `this`; arrow keeps the outer one.
function fetchEmployee(id, callback) {
  setTimeout(() => callback({ id, name: "Amit" }), 10);
}
fetchEmployee(1, (emp) => console.log("callback received:", emp));
function step1(cb) { setTimeout(() => cb("step1 done"), 5); }
function step2(cb) { setTimeout(() => cb("step2 done"), 5); }
step1((r1) => step2((r2) => console.log(r1, "->", r2)));
const names = ["Amit", "Rahul", "Neha"];
console.log(names.map((n) => n.toUpperCase()));
