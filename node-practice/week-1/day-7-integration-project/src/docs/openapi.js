const { EMPLOYEE_SORTABLE_FIELDS } = require("../constants");
const pageParams = [
  { name: "page", in: "query", schema: { type: "integer", default: 1 } },
  { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
  { name: "search", in: "query", schema: { type: "string" }, description: "Global search across name/email/department" },
  { name: "sort", in: "query", schema: { type: "string", enum: [...EMPLOYEE_SORTABLE_FIELDS] } },
  { name: "order", in: "query", schema: { type: "string", enum: ["ASC", "DESC"] } },
];
const idParam = [{ name: "id", in: "path", required: true, schema: { type: "integer" } }];
const ok = { description: "Success (standard {success,data,pagination?} envelope)" };
const err = { description: "Error ({success:false,message,errors?})" };
module.exports = {
  openapi: "3.0.3",
  info: { title: "Employee Management Backend V1", version: "1.0.0", description: "Week 1 integration project" },
  paths: {
    "/health": { get: { summary: "Liveness check", responses: { "200": ok } } },
    "/api/v1/employees": {
      get: {
        summary: "List employees (pagination, search, departmentId/department, salary/date filters, sorting)",
        parameters: [
          ...pageParams,
          { name: "departmentId", in: "query", schema: { type: "integer" } },
          { name: "department", in: "query", schema: { type: "string" } },
          { name: "minSalary", in: "query", schema: { type: "number" } },
          { name: "maxSalary", in: "query", schema: { type: "number" } },
          { name: "fromDate", in: "query", schema: { type: "string", format: "date" } },
          { name: "toDate", in: "query", schema: { type: "string", format: "date" } },
        ],
        responses: { "200": ok, "400": err },
      },
      post: {
        summary: "Create employee {name,email,salary,departmentId?}",
        responses: { "201": ok, "400": err, "404": err, "409": err },
      },
    },
    "/api/v1/employees/{id}": {
      get: { summary: "Employee details", parameters: idParam, responses: { "200": ok, "404": err } },
      put: { summary: "Replace employee (full)", parameters: idParam, responses: { "200": ok, "400": err, "404": err, "409": err } },
      patch: { summary: "Partially update employee", parameters: idParam, responses: { "200": ok, "400": err, "404": err, "409": err } },
      delete: { summary: "Delete employee", parameters: idParam, responses: { "200": ok, "404": err } },
    },
    "/api/v1/departments": {
      get: { summary: "List departments (search, pagination, sorting)", parameters: pageParams, responses: { "200": ok } },
      post: { summary: "Create department {name}", responses: { "201": ok, "400": err, "409": err } },
    },
    "/api/v1/departments/{id}": {
      get: { summary: "Department details", parameters: idParam, responses: { "200": ok, "404": err } },
      put: { summary: "Replace department", parameters: idParam, responses: { "200": ok, "400": err, "404": err, "409": err } },
      patch: { summary: "Partially update department", parameters: idParam, responses: { "200": ok, "400": err, "404": err, "409": err } },
      delete: { summary: "Delete department (409 if employees assigned)", parameters: idParam, responses: { "200": ok, "404": err, "409": err } },
    },
  },
};
