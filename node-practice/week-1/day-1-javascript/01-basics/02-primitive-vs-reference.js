let a = 10;
let b = a;
b = 99;
console.log("primitive copy: a =", a, "| b =", b);
const emp1 = { id: 1, name: "Amit" };
const emp2 = emp1;
emp2.name = "Rahul";
console.log("reference alias: emp1.name =", emp1.name);
const arr1 = [1, 2, 3];
const arr2 = arr1;
arr2.push(4);
console.log("array alias: arr1 =", arr1);
console.log("primitives equal by value:  ", 10 === 10);
console.log("objects equal by identity:  ", { id: 1 } === { id: 1 });
console.log("same object equal:          ", emp1 === emp2);
function bump(obj , num ) {
  obj.salary = 50000;
  num = num + 1;
}
const emp3 = { id: 3 };
let n = 5;
bump(emp3, n);
console.log("after bump: emp3 =", emp3, "| n =", n);
console.log("typeof null =", typeof null);
console.log("null === undefined:", null === undefined);
