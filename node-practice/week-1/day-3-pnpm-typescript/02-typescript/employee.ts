interface Employee {
  id: number;
  name: string;
  salary: number;
  department?: string;
  readonly createdAt: Date;
}
type Role = "admin" | "manager" | "employee";
type EmployeeWithRole = Employee & { role: Role };
const DEPT = {
  IT: "IT",
  HR: "HR",
  FINANCE: "Finance",
} as const;
type Department = (typeof DEPT)[keyof typeof DEPT];
function annualSalary(emp: Pick<Employee, "salary">): number {
  return emp.salary * 12;
}
function createEmployee(input: Omit<Employee, "id" | "createdAt"> & { department?: Department }): EmployeeWithRole {
  return {
    ...input,
    id: Math.floor(Math.random() * 10000),
    createdAt: new Date(),
    role: "employee",
  };
}
const neha: EmployeeWithRole = createEmployee({ name: "Neha", salary: 60000, department: DEPT.IT });
console.log(neha.name, annualSalary(neha));
// const emp: Employee = { name: "X" };          // ERROR: missing id/salary/createdAt
// annualSalary({ salary: "60000" });            // ERROR: string not assignable to number
// neha.role = "superuser";                      // ERROR: not a member of the Role union
export { Employee, EmployeeWithRole, Role, Department, DEPT, annualSalary, createEmployee };
