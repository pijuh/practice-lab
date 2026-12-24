// Answer for the profiling challenge (shown in Practice Lab 5): build a Map once, then look up by id.
const customers = [];
for (let i = 0; i < 5000; i++) customers.push({ id: i, name: `Customer ${i}` });
const orders = [];
for (let i = 0; i < 20000; i++) orders.push({ customerId: (i * 31) % 5000, amount: 100 + (i % 7) * 50 });

const byId = new Map(customers.map((c) => [c.id, c]));
function nameFor(id) {
  return byId.get(id).name;
}

console.time("report");
let lines = 0;
for (const order of orders) {
  const name = nameFor(order.customerId);
  if (name) lines++;
}
console.timeEnd("report");
console.log("report lines:", lines);
