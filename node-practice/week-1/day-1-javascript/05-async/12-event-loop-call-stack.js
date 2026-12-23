function third() { console.log("call stack: deepest point reached"); }
function second() { third(); }
function first() { second(); }
first();
console.log("1. synchronous start");
setTimeout(() => console.log("5. macrotask (setTimeout 0ms)"), 0);
Promise.resolve().then(() => console.log("3. microtask (Promise.then)"));
queueMicrotask(() => console.log("4. microtask (queueMicrotask)"));
process.nextTick(() => console.log("2. nextTick (Node, runs before promises)"));
console.log("1b. synchronous end (whole script finishes before any async callback)");
// Expected order:
//   2       -> nextTick queue drains first (Node-specific)
//   3, 4    -> microtask queue drains COMPLETELY (incl. callbacks queued by callbacks)
//   5       -> macrotask queue, one callback per loop turn, then microtasks drain again
// Why it matters in Node: a tight while(true) loop or heavy sync CPU work
// blocks the event loop — no timer, request or promise can run until it yields.
