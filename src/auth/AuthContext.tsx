import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import { authApi } from '@/api/auth.api';
import { tokenStorage } from './tokenStorage';
import type { LoginPayload, RegisterPayload } from '@/types/api';
import { ROLE_REFUGIO } from '@/types/api';

interface AuthUser {
  username: string;
  email: string;
  roles: number[];
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  hasRole: (roleId: number) => boolean;
  isVet: boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const token = tokenStorage.getToken();
    const username = tokenStorage.getUsername();

    if (token && username) {
      // Load email from /me — best effort
      authApi
        .me()
        .then((me) => {
          setUser({ username: me.username, email: me.email, roles: me.roles });
          // Sync roles from server
          tokenStorage.setSession(token, tokenStorage.getRefreshToken() ?? '', me.username, me.roles);
        })
        .catch(() => {
          // Token invalid — clear session
          tokenStorage.clear();
          setUser(null);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const res = await authApi.login(payload);
    tokenStorage.setSession(res.token, res.refreshToken, res.username, res.roles);
    // Fetch full profile to get email
    const me = await authApi.me();
    setUser({ username: me.username, email: me.email, roles: res.roles });
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const res = await authApi.register(payload);
    tokenStorage.setSession(res.token, res.refreshToken, res.username, res.roles);
    const me = await authApi.me();
    setUser({ username: me.username, email: me.email, roles: res.roles });
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  const hasRole = useCallback(
    (roleId: number) => (user?.roles ?? []).includes(roleId),
    [user],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        register,
        logout,
        hasRole,
        isVet: (user?.roles ?? []).includes(ROLE_REFUGIO),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
