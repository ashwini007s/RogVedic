import { createContext, useContext, useState, useMemo } from "react";

const CurrencyContext = createContext();

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("INR"); // 'INR' or 'USD'
  const EXCHANGE_RATE = 83.5; // 1 USD = 83.5 INR

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === "INR" ? "USD" : "INR"));
  };

  const formatPrice = (priceInInr) => {
    if (currency === "USD") {
      const priceInUsd = priceInInr / EXCHANGE_RATE;
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(priceInUsd);
    } else {
      // INR formatting rules based on old logic: L for Lakhs, K for thousands
      if (priceInInr >= 100000) {
        return `₹${(priceInInr / 100000).toFixed(priceInInr % 100000 === 0 ? 0 : 1)}L`;
      } else if (priceInInr >= 1000) {
        return `₹${(priceInInr / 1000).toFixed(0)}K`;
      }
      return `₹${priceInInr}`;
    }
  };

  const value = useMemo(
    () => ({
      currency,
      toggleCurrency,
      formatPrice,
    }),
    [currency]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
