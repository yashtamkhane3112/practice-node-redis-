const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function getEmployee(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) resolve({ id: 1, name: "Amit" });
      else reject(new Error(`Employee ${id} not found`));
    }, 20);
  });
}
getEmployee(1)
  .then((emp) => emp.name)
  .then((name) => console.log("chained .then:", name))
  .catch((err) => console.log("caught:", err.message));
async function main() {
  try {
    const emp = await getEmployee(1);
    console.log("awaited:", emp);
    await getEmployee(999);
  } catch (error) {
    console.log("try/catch caught:", error.message);
  } finally {
    console.log("finally always runs (cleanup here)");
  }
  async function inner() {
    throw new Error("boom inside async");
  }
  try {
    await inner();
  } catch (e) {
    console.log("propagated:", e.message);
  }
}
main();
