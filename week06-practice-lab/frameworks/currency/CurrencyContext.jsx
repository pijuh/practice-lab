import { createContext, useContext } from "react";

// Answer for the React #8 challenge (shown in Practice Lab 6): the currency label comes from context.
const CurrencyContext = createContext("KES");

export function CurrencyProvider({ currency, children }) {
  return <CurrencyContext value={currency}>{children}</CurrencyContext>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
