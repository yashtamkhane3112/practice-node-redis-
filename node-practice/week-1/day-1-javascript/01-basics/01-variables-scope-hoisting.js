console.log("var before assignment:", x);
var x = 10;
console.log("var after assignment: ", x);
try {
  console.log(y); // ReferenceError: Cannot access 'y' before initialization
} catch (e) {
  console.log("let before declaration throws:", e.constructor.name);
}
let y = 20;
{
  let insideLet = 1;
  var leakedVar = 2;
  console.log("inside block, let:", insideLet);
}
console.log("var leaked out of block:", leakedVar);
function demoScope() {
  var functionVar = "visible in function";
  let functionLet = "also visible in function";
  if (true) {
    var functionVar = "re-declared! var leaks from inner block too";
    let blockLet2 = "block only";
  }
  console.log(functionVar);
  console.log(functionLet);
}
demoScope();
const employee = { id: 1, name: "Amit" };
employee.name = "Amit Kumar";
console.log("const object mutated:", employee);
