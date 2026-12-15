import type { Confirmation } from "@/components/confirm-dialog";
import putUserRole from "@/services/admin/putUserRole";
import putUserStatus from "@/services/admin/putUserStatus";
import type { AdminUser } from "@/services/admin/types";
import type { UserRole } from "@/types/user";
import { ROLE_LABELS } from "@/utils/user-display";

export const fullName = (user: AdminUser) => `${user.firstName} ${user.lastName}`;

export function roleChange(user: AdminUser, role: UserRole): Confirmation {
  return {
    title: `Make ${fullName(user)} a ${ROLE_LABELS[role].toLowerCase()}?`,
    description:
      role === "super_admin"
        ? "They will be able to manage every user, including you."
        : "Their access changes right away, and they may need to sign in again.",
    confirmLabel: "Change role",
    isDestructive: role === "super_admin",
    action: () => putUserRole(user.userId, role),
  };
}

export function statusChange(user: AdminUser): Confirmation {
  return user.suspendedAt
    ? {
        title: `Reactivate ${fullName(user)}?`,
        description: "They will be able to sign in again.",
        confirmLabel: "Reactivate",
        action: () => putUserStatus(user.userId, "active"),
      }
    : {
        title: `Suspend ${fullName(user)}?`,
        description:
          "They lose access right away. Their listings and records are kept.",
        confirmLabel: "Suspend",
        isDestructive: true,
        action: () => putUserStatus(user.userId, "suspended"),
      };
}
