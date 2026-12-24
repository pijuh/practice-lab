import { addTip, formatKES } from "./prices.js";

const total = 550;
console.log("Total with tip:", formatKES(addTip(total, 10)));
