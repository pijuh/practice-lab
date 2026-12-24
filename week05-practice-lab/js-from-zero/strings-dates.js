// Answer for the strings and dates challenge (shown in Practice Lab 5).
const shop = "seeker cafe";
const when = new Date("2026-12-28T18:00:00+03:00");
const items = [
  { name: "Chai", price: 350 },
  { name: "Chapati", price: 60 },
];

const date = when.toLocaleDateString("en-GB", { timeZone: "Africa/Nairobi", weekday: "short", day: "numeric", month: "short", year: "numeric" });
console.log(`${shop.toUpperCase()} - ${date.replace(",", "")}`);
for (const item of items) {
  console.log(item.name.padEnd(10, ".") + String(item.price).padStart(6));
}
