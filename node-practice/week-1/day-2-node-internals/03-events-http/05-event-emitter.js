const { EventEmitter } = require("events");
class NotificationService extends EventEmitter {
  notifyEmployee(userEmail, message) {
    const hadListeners = this.emit("employee:welcomed", { userEmail, message });
    console.log("emitted, had listeners:", hadListeners);
  }
}
const notifier = new NotificationService();
notifier.on("employee:welcomed", ({ userEmail, message }) => {
  console.log(`[EMAIL] to ${userEmail}: ${message}`);
});
notifier.on("employee:welcomed", ({ userEmail }) => {
  console.log(`[AUDIT LOG] welcome sent to ${userEmail}`);
});
notifier.once("employee:welcomed", () => console.log("[ONCE] first welcome ever"));
// Special "error" event: emitting "error" with no listener THROWS — always handle it
notifier.on("error", (err) => console.log("[ERROR HANDLER]", err.message));
notifier.notifyEmployee("amit@example.com", "Welcome aboard!");
notifier.notifyEmployee("neha@example.com", "Welcome aboard!");
notifier.emit("error", new Error("mail server unreachable"));
console.log("a Timeout is an emitter:", typeof setTimeout(() => {}, 1000).on === "function");
