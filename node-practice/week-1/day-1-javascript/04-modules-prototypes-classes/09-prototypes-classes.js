function EmployeeOld(name, salary) {
  this.name = name;
  this.salary = salary;
}
EmployeeOld.prototype.describe = function () {
  return `${this.name} earns ${this.salary}`;
};
const e1 = new EmployeeOld("Amit", 40000);
console.log(e1.describe());
console.log("instanceof:", e1 instanceof EmployeeOld);
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hello, I am ${this.name}`;
  }
}
class Employee extends Person {
  #bonus = 0;
  constructor(name, salary) {
    super(name);
    this.salary = salary;
  }
  get annualSalary() { // getter: accessed like a property, runs code
    return this.salary * 12;
  }
  addBonus(amount) {
    this.#bonus += amount;
    return this;
  }
  describe() {
    return `${this.name} earns ${this.salary} (+bonus ${this.#bonus})`;
  }
  static companyName = "PracticeCorp";
}
const emp = new Employee("Neha", 60000).addBonus(5000);
console.log(emp.greet());
console.log(emp.describe());
console.log("annual:", emp.annualSalary);
console.log("static:", Employee.companyName);
// console.log(emp.#bonus);    // SyntaxError outside the class — that is the point
// --- Prototype chain in one picture (console): emp -> Employee.prototype
//     -> Person.prototype -> Object.prototype -> null ---
console.log(Object.getPrototypeOf(emp) === Employee.prototype);
