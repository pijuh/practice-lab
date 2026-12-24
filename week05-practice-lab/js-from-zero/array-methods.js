// Answer for the array methods challenge (shown in Practice Lab 5).
const orders = [
  { customer: "Wanjiku", total: 470, paid: true },
  { customer: "Ali", total: 200, paid: false },
  { customer: "Amina", total: 550, paid: true },
  { customer: "Otieno", total: 350, paid: false },
];

const unpaid = orders.filter((order) => !order.paid);
const owed = unpaid.reduce((sum, order) => sum + order.total, 0);
const names = unpaid.map((order) => order.customer);

console.log("Unpaid total: KES", owed);
console.log("Unpaid customers:", names.join(", "));
