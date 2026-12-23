# Day 1 — Advanced JavaScript for Backend Developers

**Objective:** the JavaScript concepts used in real-world Node.js apps.
Run every file top to bottom; each prints labelled output (`node <path>`).

## Topic → file map

| # | Topic | File | Key idea |
|---|---|---|---|
| 1 | Variables, scope, hoisting | `01-basics/01-variables-scope-hoisting.js` | `var` hoists & leaks; `let/const` are block-scoped with a TDZ |
| 2 | Primitive vs reference types | `01-basics/02-primitive-vs-reference.js` | Primitives copy by value, objects by reference (aliasing!) |
| 3 | Functions, arrows, callbacks | `01-basics/03-functions-callbacks.js` | Arrows capture `this` lexically; callbacks = later-executed functions |
| 4 | Closures & lexical scope | `02-closures-higher-order/04-closures-lexical-scope.js` | Inner functions remember their defining scope → private state |
| 5 | Higher-order fns, array methods | `02-closures-higher-order/05-higher-order-array-methods.js` | map/filter/reduce/find/some/every over the `employees` example |
| 6 | Destructuring, spread & rest | `03-objects-arrays/06-destructuring-spread-rest.js` | Unpack, copy/merge, collect leftovers — same `...` both ways |
| 7 | Shallow vs deep copy | `03-objects-arrays/07-shallow-vs-deep-copy.js` | Spread shares nested objects; `structuredClone` deep-copies |
| 8 | ES modules vs CommonJS | `04-modules-prototypes-classes/08-esm-vs-commonjs.mjs` (+`lib.mjs`, `helper.cjs`) | `.mjs`=ESM, `.cjs`=CJS, `.js` follows `package.json` `"type"` |
| 9 | Prototypes & classes | `04-modules-prototypes-classes/09-prototypes-classes.js` | Prototype chain inheritance; classes are syntax over it; `#private` fields |
| 10 | Promises, async/await, try/catch | `05-async/10-promises-async-await-trycatch.js` | pending→fulfilled/rejected; `throw` in async = rejection |
| 11 | Promise.all / allSettled / race | `05-async/11-promise-all-allsettled-race.js` | Parallel combinators; race = timeout pattern |
| 12 | Event loop, micro vs macrotasks, call stack | `05-async/12-event-loop-call-stack.js` | Stack → nextTick → microtasks (drain fully) → macrotasks |

## Hands-on lab

`lab-employee-crud.js` — employee CRUD utility: closure-private store,
reusable `async` create/read/update/delete, `Promise.all` fetching, and
not-found errors via `throw`. This exact in-memory pattern returns in
Day 4 behind Express.

## 20 exercises (do these by editing the files)

1. Predict then run: `var` vs `let` in a `for` loop with `setTimeout`.
2. Write `deepFreeze()` using recursion.
3. Implement `map/filter/reduce` by hand with plain loops + callbacks.
4. Use `reduce` to group employees by department with salary totals.
5. Destructure a function return value with renamed + defaulted fields.
6. Show `Object.assign` shallow-copy aliasing, then fix with `structuredClone`.
7. Build a closure `once(fn)` that runs `fn` only on the first call.
8. Build `curry(fn)` for a 3-argument function.
9. Convert a callback API to a Promise API (manual promisify).
10. Chain 3 `.then` calls where each transforms the previous value.
11. Use `Promise.allSettled` to call 3 fake APIs, report success/failures.
12. Implement timeout with `Promise.race` + `setTimeout`.
13. Add a new employee class method `promote(percent)` and test it.
14. Use spread to merge two employee objects, later key wins — verify.
15. Use rest to write `getPublicInfo(emp)` that strips `salary`/`password`.
16. Demonstrate TDZ error for `const` in a block.
17. Write `sleep(ms)` and await it in a loop vs `Promise.all` — time both.
18. Show stack overflow with infinite recursion; catch `RangeError`.
19. Create an ESM module and import it from a `.cjs` file via `createRequire`.
20. Re-implement the lab store with a `class` instead of a closure.

## Assessment — short answers

- **Closure:** a function bundled with the variables of the scope where it
  was *defined* (lexical scope). They survive after that scope finishes
  running, giving private state (counter, bank account in file 04).
- **Event loop:** the call stack runs synchronous code first. When it
  empties, Node drains `nextTick`, then *all* microtasks (Promises), then
  runs one macrotask (timer/I/O callback), then repeats. Async work never
  blocks the stack — its callback is queued until the stack is free.
- **Promises:** an object representing a future value (pending → fulfilled
  or rejected). `.then/.catch` chain reactions; `async/await` is the same
  machinery with synchronous-looking syntax. `throw` inside `async` rejects.
- **Shallow vs deep copy:** shallow copies only the top level — nested
  objects/arrays are shared references (mutating one affects both). Deep
  copy duplicates the whole graph (`structuredClone`).
- **Async execution:** starting an async operation returns immediately
  (a Promise/timer is registered); execution resumes later via the queues
  above. Blocking sync CPU work stalls *everything*, microtasks before macrotasks.
