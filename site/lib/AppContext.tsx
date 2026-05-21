"use client";
import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type User = { name: string; confirmed: boolean };

type Ctx = {
  user: User;
  setUser: (u: User) => void;
  showPseudo: boolean;
  openPseudo: () => void;
  closePseudo: () => void;
  showDash: boolean;
  openDash: () => void;
  closeDash: () => void;
};

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({ name: "Léo_M", confirmed: false });
  const [showPseudo, setShowPseudo] = useState(false);
  const [showDash, setShowDash] = useState(false);

  const openPseudo = useCallback(() => setShowPseudo(true), []);
  const closePseudo = useCallback(() => setShowPseudo(false), []);
  const openDash = useCallback(() => setShowDash(true), []);
  const closeDash = useCallback(() => setShowDash(false), []);

  return (
    <AppCtx.Provider value={{ user, setUser, showPseudo, openPseudo, closePseudo, showDash, openDash, closeDash }}>
      {children}
    </AppCtx.Provider>
  );
}

export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error("useApp outside provider");
  return v;
}
