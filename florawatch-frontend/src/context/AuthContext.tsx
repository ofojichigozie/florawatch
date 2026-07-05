import { createContext, ReactNode, useCallback, useEffect, useState } from 'react';
import { Admin } from '../types';
import * as authService from '../services/auth.service';
import { disconnectSocket } from '../services/socket.service';
import { AUTH_ADMIN_KEY, AUTH_TOKEN_KEY } from '../utils/constants';
import { getErrorMessage } from '../utils/errors';

interface AuthContextValue {
  admin: Admin | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readStoredAdmin(): Admin | null {
  const raw = localStorage.getItem(AUTH_ADMIN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Admin;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // On first load, trust the locally stored session and verify it in the
  // background. If the token is no longer valid, the axios interceptor
  // in services/api.ts will redirect to /login on the resulting 401.
  useEffect(() => {
    const storedToken = localStorage.getItem(AUTH_TOKEN_KEY);
    const storedAdmin = readStoredAdmin();

    if (storedToken && storedAdmin) {
      setAdmin(storedAdmin);
      authService
        .fetchCurrentAdmin()
        .then((freshAdmin) => {
          setAdmin(freshAdmin);
          localStorage.setItem(AUTH_ADMIN_KEY, JSON.stringify(freshAdmin));
        })
        .catch(() => {
          // Interceptor handles redirect + cleanup on 401; nothing else to do.
        })
        .finally(() => setIsInitializing(false));
    } else {
      setIsInitializing(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const { token, admin: loggedInAdmin } = await authService.login(email, password);
      localStorage.setItem(AUTH_TOKEN_KEY, token);
      localStorage.setItem(AUTH_ADMIN_KEY, JSON.stringify(loggedInAdmin));
      setAdmin(loggedInAdmin);
    } catch (error) {
      throw new Error(getErrorMessage(error, 'Login failed'));
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_ADMIN_KEY);
    disconnectSocket();
    setAdmin(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ admin, isAuthenticated: Boolean(admin), isInitializing, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
