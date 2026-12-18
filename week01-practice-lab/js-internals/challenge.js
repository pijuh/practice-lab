// Your turn: predict the output, then run it with node.
setTimeout(() => {
  console.log("1");
  Promise.resolve().then(() => console.log("2"));
}, 0);

setTimeout(() => console.log("3"), 0);

Promise.resolve().then(() => {
  console.log("4");
  setTimeout(() => console.log("5"), 0);
});

(async () => {
  console.log("6");
  await null;
  console.log("7");
  process.nextTick(() => console.log("8"));
  queueMicrotask(() => console.log("9"));
})();

console.log("10");
