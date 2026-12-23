// Answer: "pot of 5 litres", then "5 false", then "pot of 2 litres". describe is shared on the prototype, and other borrows the same function.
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
