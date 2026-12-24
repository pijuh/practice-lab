// A UDP server on port 4001: no connections, just separate messages (datagrams).
const dgram = require("node:dgram");

const server = dgram.createSocket("udp4");
server.on("message", (msg, from) => console.log(`datagram from ${from.address}:${from.port}: ${msg}`));
server.bind(4001, () => console.log("UDP server listening on port 4001"));
