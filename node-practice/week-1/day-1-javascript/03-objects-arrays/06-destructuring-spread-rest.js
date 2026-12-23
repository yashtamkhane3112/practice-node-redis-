const employee = {
  id: 1,
  name: "Amit",
  salary: 40000,
  address: { city: "Pune", pin: 411001 },
  skills: ["Node", "Express"],
};
const { name, salary: pay, dept = "General", address: { city } } = employee;
console.log(name, pay, dept, city);
const [firstSkill, , thirdSkill = "SQL", ...otherSkills] = [...employee.skills, "MongoDB", "Redis"];
console.log(firstSkill, thirdSkill, otherSkills);
let a = 1, b = 2;
[a, b] = [b, a];
console.log("swap:", a, b);
const updated = { ...employee, salary: 55000 };
console.log("spread copy:", updated.salary, "| original:", employee.salary);
function sumAll(...numbers) {
  return numbers.reduce((s, n) => s + n, 0);
}
console.log("rest params:", sumAll(1, 2, 3, 4));
const { salary, ...publicInfo } = employee;
console.log("rest object (no salary):", publicInfo);
function printEmployee({ name, salary }) {
  console.log(`  ${name} earns ${salary}`);
}
printEmployee(employee);
const pays = [40000, 50000];
console.log("spread call:", Math.max(...pays));
