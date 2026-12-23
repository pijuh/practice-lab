// Your turn: predict all four lines, then run the file.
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
