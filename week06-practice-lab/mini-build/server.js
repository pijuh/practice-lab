// A tiny practice server for this lesson. You don't need to understand it yet:
// the Node.js backend course builds one like it step by step.
import { createServer } from "node:http";

const menu = [
  { id: 1, name: "Chai", price: 350, available: true },
  { id: 2, name: "Mandazi", price: 120, available: true },
  { id: 3, name: "Samosa", price: 80, available: false },
];
let nextId = 101;

createServer((req, res) => {
  if (req.method === "GET" && req.url === "/menu") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));
  } else if (req.method === "POST" && req.url === "/orders") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const order = JSON.parse(body);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ id: nextId++, ...order, status: "received" }));
    });
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
}).listen(3000, () => console.log("Cafe API on http://localhost:3000"));
