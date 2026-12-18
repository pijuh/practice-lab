// Your turn solution: server.js plus a DELETE /todos?id=N route.
const http = require("node:http");

// MODEL: where the data lives. An array stands in for a database.
const todos = [{ id: 1, text: "Learn what a framework is", done: true }];
let nextId = 2;

// ROUTER: a table of "method + path" -> handler.
const routes = [];
function route(method, path, handler) {
  routes.push({ method, path, handler });
}

// HANDLERS (controllers): read the request, use the model, send a response.
route("GET", "/", (req, res) => {
  send(res, 200, { message: "Hello, Seekers" });
});

route("GET", "/todos", (req, res) => {
  send(res, 200, todos);
});

route("POST", "/todos", async (req, res) => {
  const body = await readJson(req);
  if (!body || typeof body.text !== "string" || body.text.trim() === "") {
    return send(res, 400, { error: "text is required" });
  }
  const todo = { id: nextId++, text: body.text.trim(), done: false };
  todos.push(todo);
  send(res, 201, todo);
});

route("DELETE", "/todos", (req, res) => {
  const { searchParams } = new URL(req.url, "http://localhost");
  const id = Number(searchParams.get("id"));
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return send(res, 404, { error: "No to-do with that id" });
  todos.splice(index, 1);
  res.writeHead(204);
  res.end();
});

// HELPERS: the boring parts a framework would give you.
function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function readJson(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve(null);
      }
    });
  });
}

// SERVER: every request comes here first, then gets routed.
const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  console.log(req.method, pathname);
  const match = routes.find((r) => r.method === req.method && r.path === pathname);
  if (!match) return send(res, 404, { error: "Not found" });
  try {
    await match.handler(req, res);
  } catch (err) {
    console.error(err);
    send(res, 500, { error: "Something went wrong" });
  }
});

server.listen(3000, () => {
  console.log("Listening on http://localhost:3000");
});
