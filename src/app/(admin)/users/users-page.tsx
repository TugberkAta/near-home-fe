import { Button } from "@heroui/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ConfirmDialog, type Confirmation } from "@/components/confirm-dialog";
import { DataTable } from "@/components/data-table";
import { Page } from "@/components/page";
import { StatusBadge } from "@/components/status-badge";
import { SearchFilter, SelectFilter } from "@/components/table-filters";
import { useAuth } from "@/contexts/auth-hooks";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getUsers from "@/services/admin/getUsers";
import type { AdminUser } from "@/services/admin/types";
import { formatDate } from "@/utils/format-date";
import { paths } from "@/utils/paths";
import { ROLE_LABELS } from "@/utils/user-display";
import { RoleSelect } from "./role-select";
import { fullName, roleChange, statusChange } from "./user-confirmations";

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
    <Page title="Users" description="Open a user to see their details and activity.">
      <div className="flex flex-wrap gap-3">
        <SearchFilter
          label="Search name, email or phone"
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
                <Link
                  to={paths.admin.user(user.userId)}
                  className="font-medium underline underline-offset-2"
                >
                  {fullName(user)}
                </Link>
                <p className="text-muted">{user.email}</p>
              </>
            ),
          },
          { header: "Phone", cell: (user) => user.phoneNumber || "–" },
          {
            header: "Role",
            cell: (user) =>
              isSelf(user) ? (
                ROLE_LABELS[user.userType]
              ) : (
                <RoleSelect
                  user={user}
                  onSelect={(role) => setConfirmation(roleChange(user, role))}
                />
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
