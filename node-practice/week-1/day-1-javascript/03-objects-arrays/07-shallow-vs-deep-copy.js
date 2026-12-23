const original = {
  id: 1,
  name: "Amit",
  address: { city: "Pune", pin: 411001 },
  skills: ["Node"],
};
const shallow = { ...original };
shallow.address.city = "Mumbai";
console.log("after shallow edit — original city:", original.address.city);
original.address.city = "Pune";
const deepClone = structuredClone(original);
deepClone.address.city = "Delhi";
deepClone.skills.push("Express");
console.log("after deep edit — original city:", original.address.city);
console.log("original skills:", original.skills);
const withData = { when: new Date(), fn: () => 1, nothing: undefined, nested: { x: 1 } };
const jsonCopy = JSON.parse(JSON.stringify(withData));
console.log("JSON copy drops function/undefined, turns Date into string:");
console.log("  when:", typeof jsonCopy.when, "| fn:", jsonCopy.fn, "| nothing:", jsonCopy.nothing);
// structuredClone keeps Date but throws on functions — know your data.
