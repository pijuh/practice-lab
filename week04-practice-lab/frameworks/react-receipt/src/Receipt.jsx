import { useState } from "react";
import LineItem from "./LineItem.jsx";

// React #4 answer: Remove last keeps every item except the final one, in a new array.
export default function Receipt({ shopName }) {
  const [order, setOrder] = useState([
    { id: 1, label: "Chai", amount: 350 },
    { id: 2, label: "Mandazi", amount: 120 },
  ]);
  const [tipPercent, setTipPercent] = useState(10);

  let subtotal = 0;
  for (const item of order) {
    subtotal += item.amount;
  }
  const tip = (subtotal * tipPercent) / 100;

  return (
    <section>
      <h1>{shopName}</h1>
      {order.length === 0 ? (
        <p>Your order is empty.</p>
      ) : (
        <ul>
          {order.map((item) => (
            <LineItem key={item.id} label={item.label} amount={item.amount} />
          ))}
          <LineItem label="Tip" amount={tip} />
        </ul>
      )}
      <p>Tip rate: {tipPercent} percent</p>
      <button onClick={() => setTipPercent(0)}>No tip</button>
      <button onClick={() => setTipPercent(10)}>10 percent</button>
      <button onClick={() => setTipPercent(20)}>20 percent</button>
      <button onClick={() => setOrder([...order, { id: order.length + 1, label: "Samosa", amount: 80 }])}>
        Add Samosa
      </button>
      <button onClick={() => setOrder(order.slice(0, -1))}>Remove last</button>
      <button onClick={() => setOrder([])}>Clear order</button>
    </section>
  );
}
