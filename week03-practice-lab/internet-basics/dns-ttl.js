// Ask the DNS system for the IPv4 addresses of a name, with each record's TTL in seconds.
const dns = require("node:dns/promises");

async function main() {
  const name = process.argv[2] || "example.com";
  const records = await dns.resolve4(name, { ttl: true });
  console.log(`Name: ${name}`);
  for (const record of records) {
    console.log(`  ${record.address}  ttl=${record.ttl}`);
  }
}

main().catch((err) => {
  console.log(`Lookup failed: ${err.code}`);
});
