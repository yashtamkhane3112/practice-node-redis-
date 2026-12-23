const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (name, ms) => delay(ms).then(() => name);
const fail = (name, ms) => delay(ms).then(() => { throw new Error(name); });
async function main() {
  // Promise.all: parallel, resolves with array in INPUT order (not completion order)
  const all = await Promise.all([ok("Amit", 30), ok("Rahul", 10), ok("Neha", 20)]);
  console.log("Promise.all:      ", all);
  try {
    await Promise.all([ok("Amit", 10), fail("DB down", 5), ok("Neha", 20)]);
  } catch (e) {
    console.log("Promise.all rejected:", e.message);
  }
  // Promise.allSettled: never rejects; you inspect each result yourself.
  const settled = await Promise.allSettled([ok("email", 10), fail("sms", 5)]);
  console.log("Promise.allSettled:", settled.map((s) => s.status + ":" + (s.value ?? s.reason.message)));
  const timeout = delay(15).then(() => { throw new Error("timed out after 15ms"); });
  try {
    await Promise.race([ok("slow query", 100), timeout]);
  } catch (e) {
    console.log("Promise.race:", e.message);
  }
  const t0 = Date.now();
  await ok("x", 20); await ok("y", 20); await ok("z", 20);
  console.log(`sequential took ~${Date.now() - t0}ms (parallel = slowest single item)`);
}
main();
