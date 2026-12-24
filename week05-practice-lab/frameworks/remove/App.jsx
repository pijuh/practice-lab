import { useState } from "react";
import Receipt from "./Receipt.jsx";
import Counter from "../src/Counter.jsx";
import OrderForm from "../src/OrderForm.jsx";
import Menu from "../src/Menu.jsx";
import Card from "../src/Card.jsx";

// Answer for the React #6 challenge (shown in Practice Lab 5): remove one line, by id, from the lifted order.
export default function App() {
  const [order, setOrder] = useState([
    { id: "1", label: "Chai", amount: 350 },
    { id: "2", label: "Mandazi", amount: 120 },
  ]);

  function addItem(item) {
    setOrder([...order, { ...item, id: crypto.randomUUID() }]);
  }

  function removeItem(id) {
    setOrder(order.filter((item) => item.id !== id));
  }

  function clearOrder() {
    setOrder([]);
  }

  return (
    <>
      <p>Items in your order: {order.length}</p>
      <Card title="Receipt">
        <Receipt shopName="Seeker Cafe" order={order} onClear={clearOrder} onRemove={removeItem} />
      </Card>
      <Card title="Menu">
        <Menu url="/menu.json" onAdd={addItem} />
      </Card>
      <OrderForm />
      <Counter />
    </>
  );
}
