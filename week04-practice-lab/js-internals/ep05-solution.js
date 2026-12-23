// Answer: undefined, b runs, c is not a function, c runs. The var a is hoisted but still undefined on line 2.
console.log(a);
var a = 1;
console.log(b());
function b() {
  return "b runs";
}
try {
  console.log(c());
} catch (err) {
  console.log(err.message);
}
var c = function () {
  return "c runs";
};
console.log(c());
