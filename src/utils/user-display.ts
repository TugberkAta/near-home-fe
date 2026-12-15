import type { User, UserRole } from "@/types/user";
import { paths } from "@/utils/paths";

export const ROLE_LABELS: Record<UserRole, string> = {
  customer: "Customer",
  provider: "Service provider",
  admin: "Administrator",
  super_admin: "Super admin",
};

export function userDisplayName(user: User) {
  return `${user.firstName} ${user.lastName}`.trim() || user.email;
}

export function userInitials(user: User) {
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;
  return (initials || user.email.charAt(0)).toUpperCase();
}

export function userRoleLabel(user: User) {
  return ROLE_LABELS[user.userType];
}

/** Whether the user can open the admin console. */
export function usesAdminPanel(user: User | null) {
  return user?.userType === "admin" || user?.userType === "super_admin";
}

/** The main screen outside the admin console. */
export function portalPathForUser(user: User | null) {
  return user?.userType === "provider" ? paths.provider.index : paths.services;
}

/** Where the user lands after signing in. */
export function homePathForUser(user: User | null) {
  return usesAdminPanel(user) ? paths.admin.index : portalPathForUser(user);
}
