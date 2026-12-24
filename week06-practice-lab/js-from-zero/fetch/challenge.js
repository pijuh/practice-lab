// Answer for the fetch challenge (Practice Lab 6). Start server.js first.
const res = await fetch("http://localhost:3000/menu");
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const menu = await res.json();

const cheap = menu.filter((item) => item.available && item.price < 200);
for (const item of cheap) {
  console.log(item.name.padEnd(10, ".") + String(item.price).padStart(6));
}
console.log("Left out:", menu.length - cheap.length);
