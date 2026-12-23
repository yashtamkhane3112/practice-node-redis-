const crypto = require("crypto");
const { execFile, spawn } = require("child_process");
const { promisify } = require("util");
const execFileAsync = promisify(execFile);
const hash = crypto.createHash("sha256").update("secret123").digest("hex");
console.log("sha256 hex:", hash);
crypto.scrypt("secret123", "random-salt", 32, (err, derivedKey) => {
  if (err) throw err;
  console.log("scrypt derived key (hex):", derivedKey.toString("hex").slice(0, 32) + "...");
});
console.log("randomUUID:", crypto.randomUUID());
console.log("random token:", crypto.randomBytes(16).toString("hex"));
console.log("random int 1-100:", crypto.randomInt(1, 101));
// --- Child process: run `node -e "..."` via execFile (no shell = safer) ---
(async () => {
  const { stdout } = await execFileAsync(process.execPath, ["-e", "console.log('child says hi')"]);
  console.log("execFile stdout:", stdout.trim());
})();
const child = spawn(process.execPath, ["-e", "for(let i=0;i<3;i++) console.log('line', i)"], { stdio: "inherit" });
child.on("close", (code) => console.log("spawn child exited with code", code));
console.log("timingSafeEqual demo:", crypto.timingSafeEqual(Buffer.from("abc"), Buffer.from("abc")));
// Always compare secrets with timingSafeEqual — === leaks length via timing.
