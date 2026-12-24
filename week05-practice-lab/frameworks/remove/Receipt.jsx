import { useEffect, useState } from "react";
import LineItem from "./LineItem.jsx";

// The order arrives as a prop. Receipt only reads it; clearing it is a request sent up through onClear.
export default function Receipt({ shopName, order, onClear, onRemove }) {
  const [tipPercent, setTipPercent] = useState(10);

  let subtotal = 0;
  for (const item of order) {
    subtotal += item.amount;
  }
  const tip = (subtotal * tipPercent) / 100;

  // Keep the browser tab title in step with the order. Runs after a render, only when the count changes.
  useEffect(() => {
    document.title = `Seeker Cafe: ${order.length} items`;
  }, [order.length]);

  return (
    <section>
      <h1>{shopName}</h1>
      {order.length === 0 ? (
        <p>Your order is empty.</p>
      ) : (
        <ul>
          {order.map((item) => (
            <LineItem key={item.id} label={item.label} amount={item.amount} onRemove={() => onRemove(item.id)} />
          ))}
          <LineItem label="Tip" amount={tip} />
        </ul>
      )}
      <p>Tip rate: {tipPercent} percent</p>
      <button onClick={() => setTipPercent(0)}>No tip</button>
      <button onClick={() => setTipPercent(10)}>10 percent</button>
      <button onClick={() => setTipPercent(20)}>20 percent</button>
      <button onClick={onClear}>Clear order</button>
    </section>
  );
}
