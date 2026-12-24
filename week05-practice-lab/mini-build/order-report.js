// Mini build: array methods, strings and errors together. A daily report from raw order lines.
const lines = ["Wanjiku,470,paid", "Ali,200,unpaid", "Amina,abc,paid", "Otieno,350,paid"];

function parseLine(line) {
  const [customer, amountText, status] = line.split(",");
  const amount = Number(amountText);
  if (Number.isNaN(amount)) throw new Error(`bad amount "${amountText}" for ${customer}`);
  return { customer, amount, paid: status === "paid" };
}

const orders = [];
for (const line of lines) {
  try {
    orders.push(parseLine(line));
  } catch (err) {
    console.log("Skipped:", err.message);
  }
}

const paid = orders.filter((o) => o.paid);
const total = paid.reduce((sum, o) => sum + o.amount, 0);
console.log("PAID ORDERS".padEnd(16, "-"));
for (const o of paid) console.log(o.customer.padEnd(10, ".") + String(o.amount).padStart(6));
console.log("Total".padEnd(10, ".") + String(total).padStart(6));
