import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { User } from "../types";

type AuthContextData = {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string, name?: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const STORAGE_KEY = "@gestao-financeira:user";

const AuthContext = createContext({} as AuthContextData);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((storedUser) => {
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  async function signIn(email: string, password: string, name?: string) {
    if (!email.includes("@") || password.length < 4) {
      throw new Error("Informe email valido e senha com ao menos 4 caracteres.");
    }

    const authenticatedUser = {
      email,
      name: name?.trim() || email.split("@")[0]
    };

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(authenticatedUser));
    setUser(authenticatedUser);
  }

  async function signOut() {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, isLoading, signIn, signOut }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
