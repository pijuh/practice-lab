import { useCurrency } from "./CurrencyContext.jsx";

// One line on the receipt. The currency label comes from context instead of being typed in.
export default function LineItem({ label, amount }) {
  const currency = useCurrency();
  return (
    <li>
      {label}: {currency} {amount}
    </li>
  );
}
