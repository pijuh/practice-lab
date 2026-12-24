// Answer for the home network challenge (Practice Lab 6).
const addresses = ["192.168.1.100", "10.0.0.5", "172.20.4.1", "172.32.0.1", "8.8.8.8", "41.90.64.10"];

function isPrivate(ip) {
  const [a, b] = ip.split(".").map(Number);
  if (a === 10) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  return false;
}

for (const ip of addresses) {
  console.log(ip.padEnd(15), isPrivate(ip) ? "private" : "public");
}
