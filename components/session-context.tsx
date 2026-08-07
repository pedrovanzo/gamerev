"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { User } from "@/lib/users-repo";

type SessionContextValue = {
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
};

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const value = useMemo<SessionContextValue>(
    () => ({
      currentUser,
      login: setCurrentUser,
      logout: () => setCurrentUser(null),
    }),
    [currentUser],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
}
