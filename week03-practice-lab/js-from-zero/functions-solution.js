function totalWithTip(amount, percent) {
  const tip = (amount * percent) / 100;
  return amount + tip;
}

console.log(totalWithTip(350, 10));
console.log(totalWithTip(1200, 15));
