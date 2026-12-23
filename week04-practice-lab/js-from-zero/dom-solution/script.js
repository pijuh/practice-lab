// Answer for the DOM challenge (shown in Practice Lab 4): Samosa added, plus an item count.
const receipt = {
  customer: "Wanjiku",
  items: [
    { name: "Chai", price: 350 },
    { name: "Mandazi", price: 120 },
    { name: "Samosa", price: 80 },
  ],
};

const customerText = document.querySelector("#customer");
customerText.textContent = `Receipt for ${receipt.customer}`;

const list = document.querySelector("#items");
let total = 0;
for (const item of receipt.items) {
  const li = document.createElement("li");
  li.textContent = `${item.name}: KES ${item.price}`;
  if (item.price > 200) {
    li.classList.add("big");
  }
  list.append(li);
  total += item.price;
}

const count = document.createElement("p");
count.textContent = `Items: ${receipt.items.length}`;
list.after(count);

document.querySelector("#total").textContent = `Total: KES ${total}`;
