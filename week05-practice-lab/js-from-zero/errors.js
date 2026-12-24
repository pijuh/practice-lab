// Answer for the errors challenge (shown in Practice Lab 5).
function parsePrice(text) {
  const value = Number(text);
  if (Number.isNaN(value) || value <= 0) {
    throw new Error(`"${text}" is not a valid price`);
  }
  return value;
}

const typed = ["350", "abc", "120", "-50"];
let total = 0;
for (const text of typed) {
  try {
    total += parsePrice(text);
  } catch (err) {
    console.log("Skipped:", err.message);
  }
}
console.log("Total:", total);
