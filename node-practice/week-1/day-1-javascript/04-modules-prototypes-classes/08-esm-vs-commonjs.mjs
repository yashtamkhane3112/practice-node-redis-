import { greet, WEEK } from "./lib.mjs";
import defaultGreet from "./lib.mjs";
console.log(greet("Amit"), "| week:", WEEK);
console.log(defaultGreet());
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { greetCommonJS } = require("./helper.cjs");
console.log(greetCommonJS("Rahul"));
// Top-level await (ESM only): no async function wrapper needed.
const fakeFetch = () => Promise.resolve("data arrived");
console.log("top-level await:", await fakeFetch());
