const { Worker } = require("worker_threads");
const path = require("path");
function runWorker(limit) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(path.join(__dirname, "worker.js"));
    worker.once("message", async (result) => {
      await worker.terminate(); // free the thread, else the process never exits
      resolve(result);
    });
    worker.once("error", reject);
    worker.postMessage(limit);
  });
}
(async () => {
  console.log("main thread free while worker counts primes up to 200000...");
  const t0 = Date.now();
  const result = await runWorker(200000);
  console.log(`worker result: primes up to ${result.limit} = ${result.primes} (took ${Date.now() - t0}ms)`);
  const [a, b] = await Promise.all([runWorker(50000), runWorker(100000)]);
  console.log("parallel workers:", a.primes, b.primes);
})();
