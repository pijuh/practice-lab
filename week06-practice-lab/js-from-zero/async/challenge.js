// Answer for the async challenge (Practice Lab 6).
import { cook } from "./cook.js";

const dishes = ["Chai", "Samosa", "Mandazi"];

async function serveOrder(dishes) {
  for (const dish of dishes) {
    try {
      const message = await cook(dish, 200);
      console.log(message);
    } catch (err) {
      console.log("Skipped:", err.message);
    }
  }
  console.log("Order done");
}

serveOrder(dishes);
