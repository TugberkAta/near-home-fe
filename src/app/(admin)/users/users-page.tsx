import { Button } from "@heroui/react";
import { useState } from "react";
import { ConfirmDialog, type Confirmation } from "@/components/confirm-dialog";
import { DataTable } from "@/components/data-table";
import { Page } from "@/components/page";
import { Select } from "@/components/select";
import { StatusBadge } from "@/components/status-badge";
import { SearchFilter, SelectFilter } from "@/components/table-filters";
import { useAuth } from "@/contexts/auth-hooks";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getUsers from "@/services/admin/getUsers";
import putUserRole from "@/services/admin/putUserRole";
import putUserStatus from "@/services/admin/putUserStatus";
import type { AdminUser } from "@/services/admin/types";
import type { UserRole } from "@/types/user";
import { formatDate } from "@/utils/format-date";
import { ROLE_LABELS } from "@/utils/user-display";

const fullName = (user: AdminUser) => `${user.firstName} ${user.lastName}`;

function roleChange(user: AdminUser, role: UserRole): Confirmation {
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

function statusChange(user: AdminUser): Confirmation {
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

export function UsersPage() {
  const { user: currentUser } = useAuth();
  const filters = useTableFilters();
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const { data, isLoading, hasError, reload } = useApiData(filters.key, () =>
    getUsers({
      page: filters.page,
      search: filters.get("search"),
      role: filters.get("role"),
      status: filters.get("status"),
    }),
  );

  const isSelf = (user: AdminUser) => user.userId === currentUser?.userId;

  return (
    <Page title="Users" description="Change roles and suspend accounts.">
      <div className="flex flex-wrap gap-3">
        <SearchFilter
          label="Search name or email"
          value={filters.get("search")}
          onChange={(value) => filters.update("search", value)}
        />
        <SelectFilter
          label="Role"
          allLabel="All roles"
          value={filters.get("role")}
          options={ROLE_LABELS}
          onChange={(value) => filters.update("role", value)}
        />
        <SelectFilter
          label="Status"
          allLabel="Any status"
          value={filters.get("status")}
          options={{ active: "Active", suspended: "Suspended" }}
          onChange={(value) => filters.update("status", value)}
        />
      </div>

      <DataTable
        label="Users"
        rows={data?.users}
        rowKey={(user) => user.userId}
        emptyMessage="No users match these filters."
        isLoading={isLoading}
        hasError={hasError}
        onRetry={reload}
        page={filters.page}
        total={data?.total ?? 0}
        pageSize={data?.pageSize ?? 1}
        onPageChange={(page) => filters.update("page", String(page))}
        columns={[
          {
            header: "User",
            cell: (user) => (
              <>
                <p className="font-medium">{fullName(user)}</p>
                <p className="text-muted">{user.email}</p>
              </>
            ),
          },
          {
            header: "Role",
            cell: (user) =>
              isSelf(user) ? (
                ROLE_LABELS[user.userType]
              ) : (
                <Select
                  aria-label={`Role of ${fullName(user)}`}
                  value={user.userType}
                  onChange={(event) =>
                    setConfirmation(
                      roleChange(user, event.target.value as UserRole),
                    )
                  }
                  className="h-8 rounded-lg border border-border bg-surface pl-3 text-sm"
                >
                  {Object.entries(ROLE_LABELS).map(([role, label]) => (
                    <option key={role} value={role}>
                      {label}
                    </option>
                  ))}
                </Select>
              ),
          },
          {
            header: "Status",
            cell: (user) =>
              user.suspendedAt ? (
                <StatusBadge tone="negative">Suspended</StatusBadge>
              ) : (
                <StatusBadge tone="positive">Active</StatusBadge>
              ),
          },
          { header: "Joined", cell: (user) => formatDate(user.createdAt) },
          {
            header: "Actions",
            className: "text-right",
            cell: (user) =>
              isSelf(user) ? (
                <span className="text-muted">You</span>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  aria-label={`${user.suspendedAt ? "Reactivate" : "Suspend"} ${fullName(user)}`}
                  onPress={() => setConfirmation(statusChange(user))}
                >
                  {user.suspendedAt ? "Reactivate" : "Suspend"}
                </Button>
              ),
          },
        ]}
      />

      {confirmation ? (
        <ConfirmDialog
          confirmation={confirmation}
          onClose={() => setConfirmation(null)}
          onDone={reload}
        />
      ) : null}
    </Page>
  );
}
