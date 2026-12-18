// challenge_solution.js — detect lost packets and say which ones to resend
const message = "Hello Seekers, welcome to the internet!";
const size = 8;

const packets = [];
for (let i = 0; i < message.length; i += size) {
  packets.push({ seq: packets.length, data: message.slice(i, i + size) });
}
const total = packets.length; // the sender tells the receiver how many to expect

// Packets 0, 1 and 3 never arrive
const arrivalOrder = [2, 4];
const arrived = arrivalOrder.map((n) => packets[n]);

// Check every expected number and collect the gaps
const received = arrived.map((p) => p.seq);
const missing = [];
for (let n = 0; n < total; n++) {
  if (!received.includes(n)) missing.push(n);
}

if (missing.length > 0) {
  console.log("Missing packets:", missing.join(", "));
  console.log("Asking the sender to resend them...");
  for (const n of missing) arrived.push(packets[n]); // the resend arrives
}

const rebuilt = arrived
  .sort((a, b) => a.seq - b.seq)
  .map((p) => p.data)
  .join("");
console.log("Rebuilt:", rebuilt);
