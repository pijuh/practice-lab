// From the modules challenge: two named exports.
export function addTip(total, percent) {
  return Math.round(total + (total * percent) / 100);
}

export function formatKES(amount) {
  return `KES ${amount}`;
}
