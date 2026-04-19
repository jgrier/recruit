"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { Role } from "@/lib/types";

interface UserState {
  userId: string;
  role: Role;
  name: string;
}

interface UserContextValue extends Partial<UserState> {
  setUser: (state: UserState) => void;
  clearUser: () => void;
  isLoaded: boolean;
}

const UserContext = createContext<UserContextValue>({
  setUser: () => {},
  clearUser: () => {},
  isLoaded: false,
});

const STORAGE_KEY = "recruit-user";

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserState | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setState(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoaded(true);
  }, []);

  const setUser = useCallback((newState: UserState) => {
    setState(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  }, []);

  const clearUser = useCallback(() => {
    setState(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <UserContext.Provider
      value={{
        userId: state?.userId,
        role: state?.role,
        name: state?.name,
        setUser,
        clearUser,
        isLoaded,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
