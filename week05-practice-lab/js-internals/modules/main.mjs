// Answer for the modules challenge (shown in Practice Lab 5): c, b, main.
// Imports are linked first, then evaluated depth-first: b.mjs imports c.mjs, so c runs first, once.
// When main.mjs imports c.mjs again, it is already evaluated, so it does not print twice.
import "./b.mjs";
import "./c.mjs";
console.log("main");
