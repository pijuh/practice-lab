// Your turn: predict every line before you run it.
function Pot(size) {
  this.size = size;
}
Pot.prototype.describe = function () {
  return "pot of " + this.size + " litres";
};

const big = new Pot(5);
console.log(big.describe());
console.log(big.size, big.hasOwnProperty("describe"));
const other = { size: 2, describe: big.describe };
console.log(other.describe());
