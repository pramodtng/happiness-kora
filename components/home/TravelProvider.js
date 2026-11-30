"use client";

import { createContext, useContext, useState } from "react";
import { defaultFilters } from "@/utils/travel.mjs";

const TravelContext = createContext(null);

export function TravelProvider({ children }) {
  const [currency, setCurrency] = useState("EUR");
  const [filters, setFilters] = useState(defaultFilters);
  const [nights, setNights] = useState(7);

  return (
    <TravelContext.Provider value={{ currency, setCurrency, filters, setFilters, nights, setNights }}>
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  return useContext(TravelContext);
}
