// Your turn: this report is slow. Profile it, find the hot function, and make it fast.
const customers = [];
for (let i = 0; i < 5000; i++) customers.push({ id: i, name: `Customer ${i}` });
const orders = [];
for (let i = 0; i < 20000; i++) orders.push({ customerId: (i * 31) % 5000, amount: 100 + (i % 7) * 50 });

function nameFor(id) {
  return customers.find((c) => c.id === id).name;
}

console.time("report");
let lines = 0;
for (const order of orders) {
  const name = nameFor(order.customerId);
  if (name) lines++;
}
console.timeEnd("report");
console.log("report lines:", lines);
