// Answer for the HTTP challenge (shown in Practice Lab 4): a new /hours route.
const http = require("node:http");

const menu = [
  { label: "Chai", amount: 350 },
  { label: "Mandazi", amount: 120 },
];

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Seeker Cafe</h1>");
  } else if (req.method === "GET" && req.url === "/menu") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(menu));
  } else if (req.method === "POST" && req.url === "/order") {
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "received" }));
  } else if (req.method === "GET" && req.url === "/hours") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ open: "07:00", close: "21:00" }));
  } else if (req.url === "/old-menu") {
    res.writeHead(301, { Location: "/menu" });
    res.end();
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});

server.listen(3001, () => console.log("Listening on http://localhost:3001"));
