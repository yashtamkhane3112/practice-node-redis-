# Day 3 — pnpm, Project Setup and TypeScript Introduction

**Objective:** professional project configuration and dependency management.
This repo itself (`node-practice/package.json`) is a working example.

> **This project uses pnpm** (pinned via `"packageManager"` in package.json).
> pnpm is npm-compatible with the same `package.json`, so every npm habit
> maps 1:1: `pnpm install` (for `npm install`), `pnpm run <script>`,
> `pnpm add <pkg>` / `pnpm add -D <pkg>` (devDependency),
> `pnpm exec <bin>` (local binary, like `npx` on installed packages),
> `pnpm dlx <pkg>` (one-off download-and-run, like `npx <pkg>`), and
> `pnpm-lock.yaml` replaces `package-lock.json`.

## Topic → file map

| Topic | Where | Key idea |
|---|---|---|
| Node LTS version management | this README | Use LTS (18/20/22). Pin with `.nvmrc` (`nvm use 22`) or `engines` in package.json — this repo: `>=18` |
| pnpm fundamentals (npm-compatible), `pnpm exec` / `pnpm dlx` | `01-pnpm-project-setup/01-package-json-and-scripts.js` | `pnpm exec tsc` runs the locally installed binary (no global install); `pnpm dlx <pkg>` is the one-off/download equivalent of npx |
| `package.json` / `pnpm-lock.yaml` | root `package.json` + file 01 | Manifest vs exact pinned tree. **Commit the lockfile**, never hand-edit |
| Dependencies vs devDependencies | root `package.json` | `dependencies` ship to production; `devDependencies` (TS, ESLint…) are build tools only |
| Semantic versioning | root ranges `^4.19.2`, `~` | `^` = compatible changes allowed; `~` = patch fixes only. MAJOR.breaking / MINOR.features / PATCH.fixes |
| pnpm scripts | root `package.json` `"scripts"` | `pnpm run start:day7`, `pnpm run check:ts`… pnpm injects `npm_package_name` etc. |
| Environment variables, `dotenv`, config management | `01-.../02-env-and-dotenv.js`, `starter-template/src/config.ts`, root `.env.example` | Validate+convert **once** in a config module at startup (fail fast); `.env` gitignored, `.env.example` committed |
| `.gitignore` | root `.gitignore` | `node_modules/`, `.env`, `dist/`, logs |
| CommonJS vs ES Modules | Day 1 file 08 + root `"type": "commonjs"` | `.js` follows `"type"`; `.mjs`/`.cjs` force it |
| TypeScript: interfaces/types, generics, type-safe functions, `tsconfig.json` | `02-typescript/employee.ts`, `generics.ts`, `tsconfig.json` | `pnpm run check:ts` type-checks; `pnpm exec tsc`, `strict: true` |
| ESLint & Prettier | `03-tooling/eslint.config.js`, `.prettierrc.json` | ESLint = correctness rules; Prettier = formatting only. Install per-project: `pnpm add -D eslint prettier` |
| Debugging with VS Code | `03-tooling/.vscode/launch.json` | Breakpoints, variables pane; works for plain JS and compiled TS (source maps) |

## Hands-on lab (deliverable)

`01-pnpm-project-setup/starter-template/` — a complete starter repo:

```powershell
cd week-1\day-3-pnpm-typescript\01-pnpm-project-setup\starter-template
Copy-Item .env.example .env
git init   # then: git add . && git commit -m "chore: node+ts starter"
pnpm install
pnpm run dev          # ts-node: src/server.ts on PORT (default 3000)
pnpm run typecheck    # tsc --noEmit
pnpm run build; pnpm start   # production path: dist/server.js
```

Reusable utility modules: see `src/config.ts` (env config) — Day 6 grows
this into `utils/`, `constants/`, etc.

## Assessment — short answers

- **pnpm-lock.yaml:** records the exact resolved dependency tree (versions +
  integrity hashes) so `pnpm install --frozen-lockfile` installs byte-identical deps everywhere.
  Without it, `^` ranges can resolve differently on another machine/date.
- **Versioning:** semver ranges (`^`, `~`) express *allowed* change;
  the lockfile pins what was *actually* installed. `pnpm update` moves
  within range; bumping MAJOR = breaking API.
- **Environment config:** secrets/ports come from the environment
  (OS in prod, `.env` via dotenv in dev), read once through a validating
  config module; `.env.example` documents variable names, `.env` is never committed.
- **TS compilation:** `tsc` reads `tsconfig.json`, type-checks, then emits
  plain JS (types erased). `--noEmit` = check only. `strict` enables the
  important null/undefined/signature checks — always keep it on.
