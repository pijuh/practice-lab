// Checks the plain DOM "Clear done" version in jsdom.
const { JSDOM } = require("jsdom");
const path = require("node:path");

async function main() {
  const file = path.join(__dirname, "index-vanilla.html");
  const dom = await JSDOM.fromFile(file, { runScripts: "dangerously", resources: "usable" });
  await new Promise((resolve) => dom.window.addEventListener("load", resolve));
  const doc = dom.window.document;
  const list = () => [...doc.querySelectorAll("li span")].map((s) => s.textContent).join(", ");

  for (const text of ["Buy milk", "Call mum", "Pay rent"]) {
    doc.querySelector("#new-todo").value = text;
    doc.querySelector("#add").click();
  }
  const doneButtons = () => [...doc.querySelectorAll("li button")].filter((b) => b.textContent === "Done");
  doneButtons()[0].click();
  doneButtons()[2].click();
  console.log("before:", list(), "->", doc.querySelector("#count").textContent);
  doc.querySelector("#clear-done").click();
  console.log("after: ", list(), "->", doc.querySelector("#count").textContent);
  dom.window.close();
}

main();
