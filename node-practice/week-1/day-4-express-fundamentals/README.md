# Day 4 — Express.js Fundamentals

**Objective:** build HTTP APIs using Express. Install once at the repo
root first: `pnpm install` in `node-practice/`.

## Topic → file map

| # | Topic | File | Key idea |
|---|---|---|---|
| 1 | Installation, app lifecycle, `app.listen` | `01-setup-routing/01-basic-server-routes-params-query.js` | `express()` + `listen`; server stays alive while the listener handle is open |
| 2 | HTTP methods, req/res objects, status codes | same + `02-body-parsing-and-methods.js` | GET/POST/PUT/PATCH/DELETE; 200/201/400/404/500 |
| 3 | Route params vs query params | file 01 | `:id` identifies **one** resource; `?filter=x` shapes a **list** response |
| 4 | Body parsing (JSON + URL-encoded) | file 02 | `express.json()` / `express.urlencoded()` must run **before** handlers |
| 5 | Middleware: app-level, router-level, built-in, custom | `02-middleware/03-middleware-order.js` | `(req,res,next)`; not calling `next()` + not responding = stalled request |
| 6 | Middleware execution order | file 03 (logs show it) | Registration order; auth middleware ending the response blocks later handlers |
| 7 | Error middleware | file 03 + lab | 4-arg `(err,req,res,next)`, registered **last**; reached via `next(err)` / thrown errors |
| 8 | Route grouping, Express Router | `02-middleware/04-router-and-static.js` | `Router()` mounted at a prefix per resource |
| 9 | Static file serving | file 04 + `public/index.html` | `express.static(dir)`; `/` serves `index.html` |
| 10 | Request lifecycle | file 04 header | network → app middleware → router → route middleware → handler → error middleware if thrown |

## Hands-on lab (deliverable)

`lab-employee-api.js` (port **3408**) — Employee CRUD in one file:
register, list, details, PUT-replace, PATCH-update, delete, with
validation and standard `{ success, data/message }` responses.

```powershell
pnpm run start:day4-lab
curl -X POST localhost:3408/api/v1/employees -H "Content-Type: application/json" -d '{"name":"Priya","department":"Finance","salary":45000}'
curl localhost:3408/api/v1/employees
```

## Assessment — short answers

- **Middleware execution order:** Express runs middleware/handlers in the
  exact order they were registered (top → bottom), per matching route.
  `app.use(express.json())` placed after a route means that route sees an
  unparsed body. Auth/logger middleware registered early wrap everything
  after them; error middleware must be last because it only runs when an
  earlier layer calls `next(err)` or throws.
- **Route params vs query params:** route params (`/employees/:id`) are
  part of the URL path and identify a specific resource — required for
  that route shape. Query params (`/employees?page=2&search=am`) are
  optional modifiers (filter/sort/paginate a *collection*). Params are
  strings from the path; query values come after `?` as `key=value` pairs.
