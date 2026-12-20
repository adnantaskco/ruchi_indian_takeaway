"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface UIContextValue {
  allergyOpen: boolean;
  openAllergy: () => void;
  closeAllergy: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [allergyOpen, setAllergyOpen] = useState(false);

  const openAllergy = useCallback(() => setAllergyOpen(true), []);
  const closeAllergy = useCallback(() => setAllergyOpen(false), []);

  return (
    <UIContext.Provider value={{ allergyOpen, openAllergy, closeAllergy }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
