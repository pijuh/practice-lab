// Your turn: change RUNS, run the file with the trace flags, and read the trace.
const RUNS = 1000; // hot enough for V8 to optimize add

function add(a, b) {
  return a + b;
}

let sum = 0;
for (let i = 0; i < RUNS; i++) {
  sum = add(sum, 1);
}
console.log("numbers:", sum);
console.log("strings:", add("x", "y"));
