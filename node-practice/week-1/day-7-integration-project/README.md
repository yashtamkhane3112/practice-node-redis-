# Day 7 — Week 1 Integration Project: Employee Management Backend V1

The Day 4 CRUD + Day 5 listing features, rebuilt on the Day 6 layered
architecture, for **two** resources. In-memory data (swap
`src/database/inMemoryDb.js` + repositories for a real DB in later weeks).

## Run

```powershell
cd D:\ReactProjects\node-practice
pnpm install            # once
pnpm run start:day7     # port 3707 (override: $env:PORT=4000; pnpm run start:day7)
curl localhost:3707/health
curl "localhost:3707/api/v1/employees?page=1&limit=2&sort=salary&order=DESC"
curl localhost:3707/api/docs
```

## Required features → where

| Feature | Implementation |
|---|---|
| Node project setup, env config | root `package.json`, `src/config/index.js` (validated), `.env.example` |
| Express server, modular structure | `src/app.js` + `src/server.js` (split), `src/modules/<feature>/` |
| Employee CRUD | `modules/employees/*` — POST 201, GET list/:id, PUT replace, PATCH partial, DELETE |
| Department CRUD | `modules/departments/*` — same verbs; delete blocked (409) while employees are assigned |
| Search & filtering | employees: global `search` (name/email/department), `departmentId`/`department`, salary range, date range. departments: `search` |
| Pagination & sorting | whitelisted sorts, clamped `limit`, `{page,limit,total,totalPages}` on every list |
| Request validation | `src/validators/*.validator.js` middleware before controllers (400 + per-field errors) |
| Standard response format | `src/utils/response.js` — `{success,message?,data,pagination?}` / `{success:false,message,errors?}` |
| Swagger documentation | `src/docs/openapi.js` at `GET /api/openapi.json`, page at `/api/docs` |
| Git + README | this repo (`node-practice/`) is git-tracked from `D:\ReactProjects` |

Business rules live in services: duplicate employee email → 409, unknown
`departmentId` → 404, duplicate department name → 409, deleting a
non-empty department → 409.

## Try it (PowerShell curl)

```powershell
curl localhost:3707/api/v1/departments
curl -X POST localhost:3707/api/v1/departments -H "Content-Type: application/json" -d '{"name":"Design"}'
curl -X POST localhost:3707/api/v1/employees -H "Content-Type: application/json" -d '{"name":"Priya","email":"priya@corp.com","salary":45000,"departmentId":4}'
curl -X PATCH localhost:3707/api/v1/employees/1 -H "Content-Type: application/json" -d '{"salary":42000}'
curl -X DELETE localhost:3707/api/v1/departments/1   # 409: employees assigned
curl localhost:3707/api/v1/employees/999             # 404 standard error
curl -X POST localhost:3707/api/v1/employees -H "Content-Type: application/json" -d '{"name":""}'  # 400 validation
```

## Complete request lifecycle (final review)

1. HTTP request hits Express → `requestLogger` middleware.
2. `express.json()` / `urlencoded()` parse the body into `req.body`.
3. Router matching: `/api/v1` → feature router → route (`POST /employees`).
4. Validator middleware checks input → 400 immediately if bad (fail fast).
5. Controller (`create`) calls the service with plain data (no req/res below).
6. Service applies rules (uniqueness, department exists) → may throw
   `httpError(statusCode)` → caught by `asyncHandler` → error middleware.
7. Repository performs the data operation on the in-memory store.
8. Service returns a DTO → controller sends the standard envelope.
9. Unmatched routes → `notFound`; thrown errors → `errorHandler` (last).
10. Logger prints method/url/status/ms on response finish.

## Architecture & boundaries

```
routes/index ──> modules/employees|departments/{routes, controller, service, repository}
                      │                │              │            │
                   validators      utils/response  constants    database/inMemoryDb
```
Dependencies point **downward only** (no circular imports): HTTP types
exist only in routes/controllers/middleware; services know repositories by
interface (constructor DI); the DB vendor is confined to repositories +
`database/`.

## Debugging exercise (intentionally broken APIs)

Break one thing, predict, then fix: (1) move `express.json()` after the
routes → bodies arrive empty; (2) remove `next()` in the logger → requests
hang; (3) return 200 instead of 201 on create; (4) delete the validator →
invalid rows enter the store; (5) throw in a service without `statusCode`
→ 500 envelope with the raw message. Use the server console + status codes
to diagnose each before looking at the code.

## Peer code review checklist

- [ ] Every list uses pagination + whitelisted sorting (no raw query into data layer)?
- [ ] Controllers contain zero business rules / zero direct data access?
- [ ] Errors thrown in services carry `statusCode`; no `res` usage below controllers?
- [ ] DTOs whitelist fields (no internal fields leak)?
- [ ] Validation runs before controllers on every mutating route?
- [ ] Secrets/config only via `src/config`; `.env` not committed?
- [ ] Naming consistent (`*.routes/controller/service/repository.js`)?
