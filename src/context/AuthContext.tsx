import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getAuthenticatedUser,
  subscribeToAuthChanges,
} from "../services/authService";
import { getUserProfile } from "../services/profileService";
import type { UserProfile } from "../services/types";

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(getAuthenticatedUser());
  const [loading, setLoading] = useState(true);

  const hydrateUser = async (nextUser: UserProfile | null) => {
    if (!nextUser) {
      setUser(null);
      setLoading(false);
      return;
    }

    const profile = await getUserProfile(nextUser.id);
    setUser(profile ?? nextUser);
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((nextUser) => {
      void hydrateUser(nextUser);
    });

    return unsubscribe;
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      refreshUser: async () => {
        await hydrateUser(getAuthenticatedUser());
      },
    }),
    [loading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
