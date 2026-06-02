import {
  createContext,
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { authApi, LoginPayload } from '../api/auth';
import { tokenStorage } from '../api/http';
import { User } from '../types/user';

const USER_KEY = 'vehicle_tracking_user';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_KEY);
    const token = tokenStorage.getAccessToken();

    if (storedUser && token) {
      setUserState(JSON.parse(storedUser) as User);
    }

    setLoading(false);
  }, []);

  const setUser = useCallback((nextUser: User | null) => {
    setUserState(nextUser);
    if (nextUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const response = await authApi.login(payload);
    tokenStorage.setTokens(response.accessToken, response.refreshToken);
    setUser(response.user);
  }, [setUser]);

  const logout = useCallback(async () => {
    try {
      const refreshToken = tokenStorage.getRefreshToken() ?? undefined;
      await authApi.logout(refreshToken);
    } catch {
      // Mantemos o logout local mesmo em falha de rede.
    } finally {
      tokenStorage.clear();
      setUser(null);
    }
  }, [setUser]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user && tokenStorage.getAccessToken()),
      loading,
      login,
      logout,
      setUser,
    }),
    [user, loading, login, logout, setUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
