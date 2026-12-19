// Check the tip function on three values. Expected: 10, 25 and 100.
function tipFor(amount, percent) {
  return (amount * percent) / 100;
}

console.log(tipFor(100, 10));
console.log(tipFor(250, 10));
console.log(tipFor(1000, 10));
