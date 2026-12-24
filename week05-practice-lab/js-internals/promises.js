// Answer for the promises challenge (shown in Practice Lab 5): 2, 6, 5, 4, 3, 1.
// Sync code first: "2" (main runs until its await) and "6".
// Then process.nextTick: "5". Then microtasks in the order they were queued: "4", then "3" (main resumes).
// Last, the timer task: "1".
setTimeout(() => console.log("1"), 0);

async function main() {
  console.log("2");
  await Promise.resolve();
  console.log("3");
}

Promise.resolve().then(() => console.log("4"));
main();
process.nextTick(() => console.log("5"));
console.log("6");
