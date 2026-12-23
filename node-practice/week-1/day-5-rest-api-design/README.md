# Day 5 — REST API Design and Advanced Request Handling

**Objective:** consistent, maintainable, scalable APIs on top of Day 4.

## Topic → file map

| # | Topic | File | Key idea |
|---|---|---|---|
| 1 | REST principles, resource design, correct status codes | `01-rest-design/01-response-format-versioning.js` | Resources = nouns (`/employees`), verbs = HTTP methods, codes = outcome |
| 2 | API versioning, backward compatibility | same file | `/api/v1` frozen; breaking changes go to `/api/v2`, old clients keep working |
| 3 | Standard response structure, response formatting | same file (`sendSuccess/sendError`) | `{ success, message?, data, pagination? }` on **every** endpoint |
| 4 | Idempotent HTTP methods | same file | GET/PUT/DELETE: N calls = 1 call's effect. POST create is not idempotent |
| 5 | Server-side pagination (offset) | `02-pagination-filtering/02-pagination-offset-vs-cursor.js` + lab | Page/limit in the **query that fetches**, with total/totalPages metadata |
| 6 | Cursor pagination | file 02 | `WHERE id > cursor LIMIT n` — stable under inserts, no page numbers/total |
| 7 | Sorting, dynamic filtering, date-range, multi-field/global search | `02-pagination-filtering/03-search-sort-filter.js` + lab | Whitelist sortable fields; clamp limit; search spans name/email/department |
| 8 | Bulk operations | `03-advanced/04-bulk-operations.js` | Arrays in, per-item results out, size-capped |
| 9 | API documentation, Swagger/OpenAPI | lab `GET /api/openapi.json` | OpenAPI 3 JSON describing paths/params; mount `swagger-ui-express` for interactive UI |

## Hands-on lab (deliverable)

`lab-employee-listing-api.js` (port **3509**) — full listing endpoint:

```text
GET /api/v1/employees?page=1&limit=2&search=it&department=IT&sort=salary&order=DESC
GET /api/v1/employees?fromDate=2026-03-01&toDate=2026-03-31&minSalary=40000
GET /api/openapi.json
```

## Assessment — short answers

- **Cursor vs offset pagination:** offset (`LIMIT n OFFSET m`) lets clients
  jump to any page and report totals, but deep offsets scan skipped rows
  and concurrent inserts shift the window (duplicates/skips while paging).
  Cursor (`WHERE id > :lastSeenId LIMIT n`) seeks by index and is stable
  under inserts/deletes — ideal for feeds and syncing huge tables — but
  can't jump to page 7 or show "total pages" cheaply.
- **Why paginate in the database, not the app:** fetching all rows then
  slicing in JS loads the entire matching table into memory/network for
  every request — O(table) time and RAM, and it explodes as data grows.
  `LIMIT/OFFSET` (or a cursor `WHERE`) in the query returns only the page
  requested, uses indexes, and scales. The app should only ever receive
  `limit` rows.
