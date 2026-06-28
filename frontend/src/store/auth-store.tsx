"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { authService } from "@/services/auth-service";
import { setAuthToken } from "@/services/api-client";
import type { LoginInput, RegisterInput, User } from "@/types";

const TOKEN_KEY = "lexiflow.token";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const applyToken = useCallback((next: string | null) => {
    setToken(next);
    setAuthToken(next);
    if (typeof window !== "undefined") {
      if (next) {
        window.localStorage.setItem(TOKEN_KEY, next);
      } else {
        window.localStorage.removeItem(TOKEN_KEY);
      }
    }
  }, []);

  useEffect(() => {
    const stored =
      typeof window !== "undefined"
        ? window.localStorage.getItem(TOKEN_KEY)
        : null;

    if (!stored) {
      setLoading(false);
      return;
    }

    setAuthToken(stored);
    setToken(stored);
    authService
      .me()
      .then((data) => setUser(data.user))
      .catch(() => applyToken(null))
      .finally(() => setLoading(false));
  }, [applyToken]);

  const login = useCallback(
    async (input: LoginInput) => {
      const data = await authService.login(input);
      applyToken(data.access_token);
      setUser(data.user);
    },
    [applyToken],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const data = await authService.register(input);
      applyToken(data.access_token);
      setUser(data.user);
    },
    [applyToken],
  );

  const logout = useCallback(() => {
    applyToken(null);
    setUser(null);
  }, [applyToken]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
