import { Select } from "@/components/select";
import type { AdminUser } from "@/services/admin/types";
import type { UserRole } from "@/types/user";
import { ROLE_LABELS } from "@/utils/user-display";
import { fullName } from "./user-confirmations";

/** Shows the saved role until the change is confirmed. */
export function RoleSelect({
  user,
  onSelect,
}: {
  user: AdminUser;
  onSelect: (role: UserRole) => void;
}) {
  return (
    <Select
      aria-label={`Role of ${fullName(user)}`}
      value={user.userType}
      onChange={(event) => onSelect(event.target.value as UserRole)}
      className="h-8 rounded-lg border border-border bg-surface pl-3 text-sm"
    >
      {Object.entries(ROLE_LABELS).map(([role, label]) => (
        <option key={role} value={role}>
          {label}
        </option>
      ))}
    </Select>
  );
}
