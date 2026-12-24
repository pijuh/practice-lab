// Mini build: modules, async and fetch together. Start server.js first.
import formatLine from "./format.js";
import { addTip, formatKES } from "./prices.js";

const API = "http://localhost:3000";

async function getMenu() {
  const res = await fetch(`${API}/menu`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function placeOrder(items) {
  const res = await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });
  return res.json();
}

try {
  const menu = await getMenu();
  const available = menu.filter((item) => item.available);
  console.log("AVAILABLE NOW".padEnd(16, "-"));
  for (const item of available) console.log(formatLine(item.name, item.price));

  const subtotal = available.reduce((sum, item) => sum + item.price, 0);
  console.log("One of each, with a 10% tip:", formatKES(addTip(subtotal, 10)));

  const order = await placeOrder(available.map((item) => item.name));
  console.log(`Order ${order.id}: ${order.status}`);
} catch (err) {
  console.log("Could not reach the cafe:", err.message);
}
