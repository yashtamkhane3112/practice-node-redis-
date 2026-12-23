# Day 2 — Node.js Internals and Core Modules

**Objective:** the Node runtime, architecture and core modules — what
actually happens under `require()`/`import` before Express exists.

## Topic → file map

| # | Topic | File | Key idea |
|---|---|---|---|
| 1 | Architecture, V8, Libuv, single-threaded loop, non-blocking I/O | `01-runtime/01-node-architecture-blocking.js` | V8 runs your JS (1 stack); Libuv does async I/O in background; sync CPU blocks all |
| 2 | Blocking vs non-blocking | same file (timed demo) | `setTimeout` ≠ wait; a `while` loop freezes the loop |
| 3 | Process lifecycle, `process`, `process.env` | `01-runtime/02-process-env-buffer.js` | `process.pid/argv/cwd/uptime/exit`; env vars are **strings** |
| 4 | Buffer & binary data | same file | Files/network are bytes; `Buffer.from/toString/concat`, hex/base64 |
| 5 | fs module | `02-core-modules/03-fs-path-os.js` | Promise/callback/sync forms; `mkdir -p`, read/write/append JSON |
| 6 | path & os modules | same file | `path.join/parse/sep`, `os.tmpdir/homedir/cpus` — OS-safe code |
| 7 | Crypto module | `02-core-modules/04-crypto-child-process.js` | Hashes, `scrypt`, `randomUUID/randomBytes`, `timingSafeEqual` |
| 8 | Child processes | same file | `execFile` (no shell = safer) / `spawn` (streaming) — real parallelism |
| 9 | Events & EventEmitter | `03-events-http/05-event-emitter.js` | `.on/.once/.emit`; unhandled `"error"` event **throws** |
| 10 | HTTP & HTTPS modules | `03-events-http/06-http-server.js` | Hand-rolled server: routing, query parsing, JSON — what Express automates |
| 11 | Streams, readable/writable/transform, pipeline | `04-streams-workers/07-streams-pipeline.js` | Chunked processing + backpressure; `pipeline()` propagates errors |
| 12 | Worker threads | `04-streams-workers/08-worker-threads.js` (+`worker.js`) | Parallel CPU threads, `postMessage`; never needed for plain I/O |

## Hands-on lab

`lab-file-manager.js` — file utility (JSON read/write in tmpdir) +
EventEmitter notification service + raw HTTP server on port **3209** +
stream-based file copy. Run it, visit `/employees`.

## Assessment — short answers

- **What is Libuv?** The C library (by the Node/libuv project) underneath
  Node: it implements the event loop, async DNS, filesystem/network I/O
  and a thread pool. V8 executes JS; Libuv handles everything non-JS and
  wakes JS up with callbacks when work finishes.
- **Why is Node good for I/O-heavy apps?** One thread can juggle thousands
  of waiting operations (DB calls, HTTP requests, file reads) because
  waiting happens in Libuv/OS, not on the JS stack. No per-request thread
  and no context-switch cost — perfect for APIs, chat, proxies, streaming.
  It is *bad* at sustained CPU work on the main thread (single stack).
- **When worker threads?** When CPU-bound work (image processing,
  compression, hashing large buffers, parsing/validating heavy payloads)
  would block the event loop and stall all requests. Workers give true
  parallelism with separate memory/event loops; I/O never needs them.

## Process lifecycle (for oral answers)

`node script.js` → V8 + Libuv init → your module runs top-to-bottom →
event loop stays alive while there is pending work (timers, sockets,
open files, servers) → when no handles remain, loop empties → `exit`
event (sync cleanup only) → process ends. `process.exit(code)` forces it.
