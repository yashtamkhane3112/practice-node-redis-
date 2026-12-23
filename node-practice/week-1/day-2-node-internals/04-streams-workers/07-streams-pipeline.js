const fs = require("fs");
const path = require("path");
const os = require("os");
const { Readable, Transform } = require("stream");
const { pipeline } = require("stream/promises");
const dir = path.join(os.tmpdir(), "node-practice-day2");
const input = path.join(dir, "input.txt");
const output = path.join(dir, "output-upper.txt");
const readable = Readable.from(["amit,40000\n", "neha,60000\n", "rahul,50000\n"]);
const toUpperCase = new Transform({
  transform(chunk, _encoding, callback) {
    callback(null, chunk.toString().toUpperCase()); // (error, transformedChunk)
  },
});
(async () => {
  await fs.promises.mkdir(dir, { recursive: true });
  const fileReadable = fs.createReadStream(path.join(__dirname, "07-streams-pipeline.js"), "utf8");
  const headLines = new Transform({
    transform(chunk, _encoding, callback) {
      callback(null, chunk.toString().split("\n").slice(0, 2).join("\n") + "\n...[truncated]\n");
    },
  });
  await pipeline(fileReadable, headLines, fs.createWriteStream(output));
  console.log("pipeline wrote:", output);
  console.log(await fs.promises.readFile(output, "utf8"));
  const collected = [];
  const sink = new Transform({
    transform(chunk, _e, cb) { collected.push(chunk.toString()); cb(); },
  });
  await pipeline(readable, toUpperCase, sink);
  console.log("transformed chunks:", collected.join(""));
  // Backpressure note: pipeline automatically pauses the readable when the
  // writable is slow — that's what makes streams memory-safe vs readFile.
})();
