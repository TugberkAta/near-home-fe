import { useMemo, useState, type ReactNode } from "react";
import { AuthContext, type AuthContextValue } from "@/contexts/auth-hooks";
import postLogin from "@/services/authentication/postLogin";
import putUserDetails from "@/services/users/putUserDetails";
import type { User } from "@/types/user";
import {
  getAccessToken,
  parseAccessToken,
  setAccessToken,
} from "@/utils/access-token";
import { ApiError } from "@/utils/http";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() =>
    parseAccessToken(getAccessToken()),
  );

  const value = useMemo<AuthContextValue>(() => {
    const startSession = (accessToken: string) => {
      const nextUser = parseAccessToken(accessToken);
      if (!nextUser) throw new Error("The API returned an unusable token.");
      setAccessToken(accessToken);
      setUser(nextUser);
    };

    const logout = () => {
      setAccessToken(null);
      setUser(null);
    };

    const withSession = async <T,>(request: () => Promise<T>) => {
      try {
        return await request();
      } catch (error) {
        // the API answers 401 without a token and 403 for a refused account
        if (
          error instanceof ApiError &&
          (error.status === 401 || error.status === 403)
        ) {
          logout();
        }
        throw error;
      }
    };

    return {
      user,
      login: async (credentials) => {
        const { accessToken } = await postLogin(credentials);
        startSession(accessToken);
      },
      updateUser: async (details) => {
        const { accessToken } = await withSession(() =>
          putUserDetails(details),
        );
        startSession(accessToken);
      },
      withSession,
      logout,
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
