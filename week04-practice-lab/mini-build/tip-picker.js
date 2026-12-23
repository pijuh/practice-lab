// Mini build: objects (the order), the DOM (drawing it) and events (the tip buttons), together.
const order = {
  items: [
    { name: "Chai", price: 350 },
    { name: "Mandazi", price: 120 },
  ],
  tipPercent: 10,
};

function render() {
  const list = document.querySelector("#items");
  list.textContent = "";
  let subtotal = 0;
  for (const item of order.items) {
    const li = document.createElement("li");
    li.textContent = `${item.name}: KES ${item.price}`;
    list.append(li);
    subtotal += item.price;
  }
  const tip = (subtotal * order.tipPercent) / 100;
  document.querySelector("#total").textContent = `Subtotal KES ${subtotal} + tip KES ${tip} = KES ${subtotal + tip}`;
}

for (const button of document.querySelectorAll("[data-tip]")) {
  button.addEventListener("click", () => {
    order.tipPercent = Number(button.dataset.tip);
    render();
  });
}

render();
