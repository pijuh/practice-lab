import Receipt from "./Receipt.jsx";
import Counter from "./Counter.jsx";
import OrderForm from "./OrderForm.jsx";

// The form comes first, then the receipt and the counter.
export default function App() {
  return (
    <>
      <OrderForm />
      <Receipt shopName="Seeker Cafe" />
      <Counter />
    </>
  );
}
