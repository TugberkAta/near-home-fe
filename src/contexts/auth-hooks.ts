import { createContext, useContext } from "react";
import type { Credentials } from "@/services/authentication/postLogin";
import type { UserDetails } from "@/services/users/putUserDetails";
import type { User } from "@/types/user";

export interface AuthContextValue {
  user: User | null;
  /** Rejects with an ApiError when the API refuses the credentials. */
  login: (credentials: Credentials) => Promise<void>;
  updateUser: (details: UserDetails) => Promise<void>;
  logout: () => void;
  /**
   * Runs an API request and signs the user out when the API refuses their
   * account: expired token, suspended, or their role changed.
   */
  withSession: <T>(request: () => Promise<T>) => Promise<T>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
