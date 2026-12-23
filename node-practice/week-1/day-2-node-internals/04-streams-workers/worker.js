const { parentPort } = require("worker_threads");
// Deliberately heavy CPU work (prime counting) — safe HERE because it
// blocks only this worker thread, never the main event loop.
function countPrimes(limit) {
  let count = 0;
  for (let i = 2; i <= limit; i++) {
    let prime = true;
    for (let j = 2; j * j <= i; j++) {
      if (i % j === 0) { prime = false; break; }
    }
    if (prime) count++;
  }
  return count;
}
parentPort.on("message", (limit) => {
  const primes = countPrimes(limit);
  parentPort.postMessage({ limit, primes });
});
