import React, { createContext, useState, useEffect, ReactNode } from "react";
import { mockLogin } from "../api/mockAPI";
import { saveToken, getToken, clearToken } from "../util/storage";

interface AuthContextType {
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  token: null,
  login: async () => {},
  logout: async () => {},
  loading: true,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Auto-login
    (async () => {
      const storedToken = await getToken();
      if (storedToken) setToken(storedToken);
      setLoading(false);
    })();
  }, []);

  const login = async (username: string, password: string) => {
    const { token } = await mockLogin(username, password);
    await saveToken(token);
    setToken(token);
  };

  const logout = async () => {
    await clearToken();
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
