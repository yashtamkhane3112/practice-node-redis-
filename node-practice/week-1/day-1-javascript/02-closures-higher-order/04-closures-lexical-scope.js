function makeCounter() {
  let count = 0;
  return function next() {
    count += 1;
    return count;
  };
}
const counterA = makeCounter();
const counterB = makeCounter();
console.log(counterA(), counterA(), counterA());
console.log(counterB());
const office = "Pune HQ";
function greeter(person) {
  const greeting = "Hello";
  return () => `${greeting}, ${person} (from ${office})`;
}
const greetAmit = greeter("Amit");
console.log(greetAmit());
function createAccount(owner, balance) {
  return {
    deposit(amount) { balance += amount; },
    getBalance() { return balance; },
    owner,
  };
}
const account = createAccount("Neha", 1000);
account.deposit(500);
console.log(account.owner, "balance:", account.getBalance());
// account.balance is undefined — no way to touch it except deposit()
function closuresInLoop() {
  const fns = [];
  for (let i = 0; i < 3; i++) {
    fns.push(() => i); // let: fresh binding per iteration -> 0,1,2
  }
  return fns.map((f) => f());
}
console.log("loop closures with let:", closuresInLoop());
// With `var` they would all share one binding and print [3, 3, 3].
