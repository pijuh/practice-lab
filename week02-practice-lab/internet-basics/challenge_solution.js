// challenge_solution.js — classify-ip.js plus two special ranges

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
  return "public";
}

const samples = ["169.254.10.20", "192.0.2.2", "192.0.3.1", "192.168.0.1", "8.8.8.8"];
const inputs = process.argv.length > 2 ? process.argv.slice(2) : samples;
for (const text of inputs) {
  console.log(text.padEnd(14), "->", classify(text));
}
