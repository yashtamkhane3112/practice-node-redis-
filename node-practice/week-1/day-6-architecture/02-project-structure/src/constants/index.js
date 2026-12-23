module.exports = Object.freeze({
  DEPARTMENTS: Object.freeze({ IT: "IT", HR: "HR", FINANCE: "Finance", GENERAL: "General" }),
  SORTABLE_FIELDS: Object.freeze(["salary", "name", "createdAt", "id"]),
  MAX_PAGE_LIMIT: 100,
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
});
