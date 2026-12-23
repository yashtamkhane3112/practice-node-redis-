# Day 6 — Application Architecture and Project Structure

**Objective:** maintainable backend structure — the refactor of Day 4+5.

## Topic → where

| Topic | Where | Key idea |
|---|---|---|
| MVC, layered architecture, modular monolith | `01-architecture-patterns/01-controller-service-repository.js` | Layers talk only downward: controller → service → repository → DB |
| Clean Architecture fundamentals | same file + structure below | Business rules (service) must not depend on HTTP or the database vendor |
| Controller-Service-Repository pattern | file 01 + `02-project-structure/src/modules/employees/*` | One job per layer, files named by role |
| Separation of concerns | whole `02-project-structure/` | Routes ≠ rules ≠ queries ≠ DTOs ≠ config |
| Dependency injection | `employee.routes.js` wiring + file `02-.../02-di-dto-validation-constants.js` | Service *receives* its repository; swap fakes/real DB freely |
| Reusable utilities, constants/enums | `src/utils/response.js`, `src/constants/index.js` | Standard responses + frozen constants imported everywhere |
| Configuration separation | `src/config/index.js` | Single module reads env; validated at startup |
| DTO patterns | `toEmployeeDTO` in service | Whitelist fields crossing the boundary (no passwordHash leaks) |
| Request validation layer | `src/validators/employee.validator.js` | Pure validator + middleware, runs before controllers |
| Database abstraction | `src/database/inMemoryDb.js` + repository | Swap this one module for Prisma/pg when a real DB arrives |
| Shared middleware | `src/middlewares/*` | Logger, 404, central error handler reused by all modules |
| Feature-based folder structure | `src/modules/<feature>/` below | Grow by adding a module folder, not by editing god-files |
| Env-specific configuration | `src/config/` + root `.env.example` | dev/prod differ in `.env`, never in code |
| Naming conventions | this folder | `*.routes.js`, `*.controller.js`, `*.service.js`, `*.repository.js`, `*.validator.js`; camelCase vars, kebab folders |
| Circular dependency prevention | file 02 footer | Lower layers never import upper layers (routes→controller→service→repo→db) |

## Recommended structure (implemented in `02-project-structure/src/`)

```
src/
├── config/index.js            # env loading + validation (only place reading process.env)
├── constants/index.js         # frozen enums/limits
├── database/inMemoryDb.js     # DB abstraction stand-in (future: Prisma/pg)
├── middlewares/               # logger.js, errorHandler.js (notFound + error)
├── modules/
│   └── employees/             # feature module: grows independently
│       ├── employee.routes.js
│       ├── employee.controller.js
│       ├── employee.service.js
│       └── employee.repository.js
├── routes/index.js            # mounts each module router under /api/v1
├── utils/response.js          # sendSuccess/sendError
├── validators/employee.validator.js
├── app.js                     # builds Express app (no listen — testable)
└── server.js                  # listen() only, port from config
```

Folders from the brief (`auth/`, `users/`, `departments/`, `integrations/`,
`jobs/`, `queues/`, `events/`, `tests/`, `docs/`, `scripts/`) are added the
same way as `modules/employees/` when those features exist — Day 7 adds
`departments/`. Don't create empty folders ahead of need.

## Hands-on lab

`02-project-structure/` — Day 4 CRUD + Day 5 listing, refactored:

```powershell
pnpm run start:day6        # http://localhost:3606 (PORT env overrides)
curl "localhost:3606/api/v1/employees?page=1&limit=1&sort=salary&order=DESC"
curl -X POST localhost:3606/api/v1/employees -H "Content-Type: application/json" -d '{"name":"Priya","email":"priya@corp.com","department":"Finance","salary":45000}'
```

## Assessment — short answer

**Why no database queries inside route handlers?** Route handlers would
then own HTTP *and* persistence *and* (usually) business rules in one
untestable blob: you can't reuse the logic elsewhere, can't unit-test a
rule without faking req/res, can't swap databases, and every handler grows
its own inconsistent query/response code. With repository/service layers,
routes stay 3-line mappings, services hold testable rules, and the DB
vendor is confined to one replaceable module.
