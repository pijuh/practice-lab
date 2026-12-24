// Answer for the TCP/UDP challenge (shown in Practice Lab 5).
const dgram = require("node:dgram");

const socket = dgram.createSocket("udp4");
let sent = 0;
for (const table of [1, 2, 3]) {
  socket.send(`table ${table} is ready`, 4001, "127.0.0.1", () => {
    sent++;
    if (sent === 3) {
      console.log("sent 3 datagrams");
      socket.close();
    }
  });
}
