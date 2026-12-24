import { CurrencyProvider } from "./CurrencyContext.jsx";
import LineItem from "./LineItem.jsx";

// Two receipts: one inside a USD provider, one with the default (KES).
export default function CheckCurrency() {
  return (
    <>
      <ul>
        <LineItem label="Chai" amount={350} />
      </ul>
      <CurrencyProvider currency="USD">
        <ul>
          <LineItem label="Chai" amount={2.7} />
        </ul>
      </CurrencyProvider>
    </>
  );
}
