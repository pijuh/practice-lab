// Mini build: a receipt from an array of items, with a function for the tip.
// Prices are in KES. The cafe and the tip rule are invented for this lesson.
function tipFor(amount, percent) {
  return (amount * percent) / 100;
}

const items = [350, 120, 80];
let subtotal = 0;

for (const price of items) {
  subtotal += price;
}

const tip = tipFor(subtotal, 10);
console.log(`Subtotal: KES ${subtotal}`);
console.log(`Tip: KES ${tip}`);
console.log(`Total: KES ${subtotal + tip}`);
