const employees = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `Employee ${i + 1}`,
  salary: 30000 + i * 1000,
  createdAt: new Date(2026, 0, i + 1).toISOString(),
}));
function offsetPage({ page = 1, limit = 10 }) {
  const total = employees.length;
  const start = (page - 1) * limit;
  return {
    data: employees.slice(start, start + limit), // SQL: LIMIT limit OFFSET start
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit), hasNextPage: page * limit < total },
  };
}
function cursorPage({ cursor = 0, limit = 10 }) {
  const after = employees.filter((e) => e.id > cursor);
  const data = after.slice(0, limit);
  const nextCursor = data.length ? data[data.length - 1].id : null;
  return { data, pagination: { limit, nextCursor, hasNextPage: after.length > limit } };
}
const ids = (list) => list.map((e) => e.id);
console.log("offset page 2:", ids(offsetPage({ page: 2, limit: 10 }).data));
console.log("offset meta:  ", offsetPage({ page: 2, limit: 10 }).pagination);
// offset page 2 now starts one row earlier -> employee 10 repeats on both pages.
employees.unshift({ id: 0, name: "New hire", salary: 1, createdAt: new Date().toISOString() });
console.log("\nafter insert at front, offset page 2:", ids(offsetPage({ page: 2, limit: 10 }).data),
  "<- id 10 now appears here AND on page 1 (shift bug)");
const c1 = cursorPage({ cursor: 0, limit: 10 });
const c2 = cursorPage({ cursor: c1.pagination.nextCursor, limit: 10 });
console.log("\ncursor page 1:", ids(c1.data), "nextCursor:", c1.pagination.nextCursor);
console.log("cursor page 2:", ids(c2.data), "nextCursor:", c2.pagination.nextCursor);
