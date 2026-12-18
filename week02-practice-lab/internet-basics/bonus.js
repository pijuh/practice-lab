// bonus.js — all three documentation blocks

function parseIPv4(text) {
  const parts = text.split(".");
  if (parts.length !== 4) return null;
  const nums = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const n = Number(part);
    if (n > 255) return null;
    nums.push(n);
  }
  return nums;
}

function classify(text) {
  const ip = parseIPv4(text);
  if (!ip) return "invalid";
  const [a, b, c] = ip;
  if (a === 127) return "loopback";
  if (a === 10) return "private";
  if (a === 172 && b >= 16 && b <= 31) return "private";
  if (a === 192 && b === 168) return "private";
  if (a === 169 && b === 254) return "link-local";
  if (a === 192 && b === 0 && c === 2) return "documentation";
  if (a === 198 && b === 51 && c === 100) return "documentation";
  if (a === 203 && b === 0 && c === 113) return "documentation";
  return "public";
}

const samples = ["192.0.2.7", "198.51.100.7", "203.0.113.7", "203.0.114.7"];
const inputs = process.argv.length > 2 ? process.argv.slice(2) : samples;
for (const text of inputs) {
  console.log(text.padEnd(14), "->", classify(text));
}
