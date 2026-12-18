// Checks the "Clear done" solution in jsdom.
const { JSDOM } = require("jsdom");
const path = require("node:path");

async function main() {
  const file = path.join(__dirname, "index-component.html");
  const dom = await JSDOM.fromFile(file, { runScripts: "dangerously", resources: "usable" });
  await new Promise((resolve) => dom.window.addEventListener("load", resolve));
  const doc = dom.window.document;
  const list = () => [...doc.querySelectorAll("li span")].map((s) => s.textContent).join(", ");

  for (const text of ["Buy milk", "Call mum", "Pay rent"]) {
    doc.querySelector("#new-todo").value = text;
    doc.querySelector('[data-action="add"]').click();
  }
  doc.querySelectorAll('[data-action="toggle"]')[0].click();
  doc.querySelectorAll('[data-action="toggle"]')[2].click();
  console.log("before:", list(), "->", doc.querySelector("#count").textContent);
  doc.querySelector('[data-action="clearDone"]').click();
  console.log("after: ", list(), "->", doc.querySelector("#count").textContent);
  dom.window.close();
}

main();
