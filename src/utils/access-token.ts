import type { User, UserRole } from "@/types/user";

const STORAGE_KEY = "near-home.access-token";
const ROLES: UserRole[] = ["customer", "provider", "admin", "super_admin"];

// Used when storage is unavailable, so the session still lasts until a reload.
let currentToken: string | null = null;

export function getAccessToken() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? currentToken;
  } catch {
    return currentToken;
  }
}

export function setAccessToken(token: string | null) {
  currentToken = token;
  try {
    if (token) localStorage.setItem(STORAGE_KEY, token);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode; the in-memory copy is used instead.
  }
}

/** Reads the user from the token, or null when it is malformed or expired. */
export function parseAccessToken(token: string | null): User | null {
  if (!token) return null;
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
    const payload = JSON.parse(new TextDecoder().decode(bytes));

    if (!ROLES.includes(payload.userType)) return null;
    if (payload.exp * 1000 <= Date.now()) return null;

    return {
      userId: payload.userId,
      firstName: payload.firstName ?? "",
      lastName: payload.lastName ?? "",
      email: payload.email ?? "",
      phoneNumber: payload.phoneNumber ?? "",
      userType: payload.userType,
    };
  } catch {
    return null;
  }
}
