const employees = [
  { id: 1, name: "Amit", salary: 40000, dept: "IT" },
  { id: 2, name: "Rahul", salary: 50000, dept: "HR" },
  { id: 3, name: "Neha", salary: 60000, dept: "IT" },
  { id: 4, name: "Priya", salary: 45000, dept: "Finance" },
];
console.log("map names:       ", employees.map((e) => e.name));
const highSalary = employees.filter((e) => e.salary >= 50000);
console.log("filter >= 50000: ", highSalary.map((e) => e.name));
console.log("find id=3:       ", employees.find((e) => e.id === 3));
console.log("some in IT?      ", employees.some((e) => e.dept === "IT"));
console.log("every >= 40000?  ", employees.every((e) => e.salary >= 40000));
const totalPayroll = employees.reduce((sum, e) => sum + e.salary, 0);
console.log("reduce payroll:  ", totalPayroll);
const byDept = employees.reduce((acc, e) => {
  (acc[e.dept] ??= []).push(e.name);
  return acc;
}, {});
console.log("reduce by dept:  ", byDept);
employees.forEach((e) => console.log(`  payslip: ${e.name}`));
const sortedDesc = [...employees].sort((a, b) => b.salary - a.salary);
console.log("sorted desc:     ", sortedDesc.map((e) => `${e.name}:${e.salary}`));
function withBonus(employee, bonusFn) {
  return { ...employee, finalSalary: employee.salary + bonusFn(employee) };
}
console.log("HOF withBonus:   ", withBonus(employees[0], (e) => e.salary * 0.1));
console.log("original untouched:", employees[0]);
