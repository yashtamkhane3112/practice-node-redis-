interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
function ok<T>(data: T): ApiResponse<T> {
  return { success: true, data };
}
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}
const employees = [
  { id: 1, name: "Amit" },
  { id: 2, name: "Neha" },
];
const res = ok(employees);
console.log(res.success, first(employees)?.name, findById(employees, 2)?.name);
export { ApiResponse, ok, first, findById };
