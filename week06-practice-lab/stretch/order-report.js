// Lab 5 stretch answer (Practice Lab 6): the report also lists unpaid orders, under a second heading.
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

const row = (label, amount) => label.padEnd(10, ".") + String(amount).padStart(6);

const paid = orders.filter((o) => o.paid);
const total = paid.reduce((sum, o) => sum + o.amount, 0);
console.log("PAID ORDERS".padEnd(16, "-"));
for (const o of paid) console.log(row(o.customer, o.amount));
console.log(row("Total", total));

const unpaid = orders.filter((o) => !o.paid);
const owed = unpaid.reduce((sum, o) => sum + o.amount, 0);
console.log("UNPAID ORDERS".padEnd(16, "-"));
for (const o of unpaid) console.log(row(o.customer, o.amount));
console.log(row("Owed", owed));
