# Node Practice

Structured, runnable code for every topic — one day = one folder, related
topics = sub-folders, one small file per topic (grouped where topics belong
together). Every file starts with a header saying what it teaches and how
to run it, and prints labelled output so you can see *why* it works.

## Setup (once)

```powershell
cd D:\ReactProjects\node-practice
pnpm install        # installs express + dotenv + typescript (see package.json)
```

Node >= 18 (LTS). Most Day 1–2 files use only built-ins and run even
without `pnpm install`.

## Layout

```
node-practice/
├── week-1/
│   ├── day-1-javascript/            Advanced JS for backend devs
│   ├── day-2-node-internals/        Node runtime + core modules
│   ├── day-3-pnpm-typescript/        pnpm, project setup, TypeScript intro
│   ├── day-4-express-fundamentals/  Express basics, middleware, routing
│   ├── day-5-rest-api-design/       Pagination, search, sorting, OpenAPI
│   ├── day-6-architecture/          Layered/modular structure, DI, DTOs
│   └── day-7-integration-project/   Employee + Department API (complete)
├── package.json          # shared deps + pnpm scripts to start each lab
├── .env.example          # copy to .env, never commit .env
└── .gitignore
```

## How to use

1. Open the day's `README.md` — it maps every topic → file, explains the
   concept in a few lines, and lists the hands-on lab + assessment answers.
2. Run one file at a time: `node week-1/day-1-javascript/01-basics/01-variables-scope-hoisting.js`
3. Server files each use a different port (documented in the file header),
   so they never clash — start one, hit it with curl/browser, `Ctrl+C`.
4. Day 4 → 5 → 6 → 7 build on each other: single-file API → listing API →
   refactored modular structure → final integration project.
