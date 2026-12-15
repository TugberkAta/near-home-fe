import { Button } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ConfirmDialog, type Confirmation } from "@/components/confirm-dialog";
import { LoadState } from "@/components/load-state";
import { Page } from "@/components/page";
import { StatusBadge } from "@/components/status-badge";
import { useAuth } from "@/contexts/auth-hooks";
import { useApiData } from "@/hooks/use-api-data";
import getUser from "@/services/admin/getUser";
import type { AdminUser, UserTotals } from "@/services/admin/types";
import { formatDate } from "@/utils/format-date";
import { paths } from "@/utils/paths";
import { ROLE_LABELS } from "@/utils/user-display";
import { RoleSelect } from "./role-select";
import { UserActivity } from "./user-activity";
import { fullName, roleChange, statusChange } from "./user-confirmations";

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-sm font-medium break-words">{children}</dd>
    </div>
  );
}

function AccountPanel({
  user,
  onChanged,
}: {
  user: AdminUser;
  onChanged: () => void;
}) {
  const { user: currentUser } = useAuth();
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  // the API refuses changes to your own role and status
  const isSelf = user.userId === currentUser?.userId;

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6">
      <dl className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <Detail label="Email">
          <a href={`mailto:${user.email}`} className="underline underline-offset-2">
            {user.email}
          </a>
        </Detail>
        <Detail label="Phone">
          {user.phoneNumber ? (
            <a
              href={`tel:${user.phoneNumber}`}
              className="underline underline-offset-2"
            >
              {user.phoneNumber}
            </a>
          ) : (
            "Not added"
          )}
        </Detail>
        <Detail label="Role">
          {isSelf ? (
            ROLE_LABELS[user.userType]
          ) : (
            <RoleSelect
              user={user}
              onSelect={(role) => setConfirmation(roleChange(user, role))}
            />
          )}
        </Detail>
        <Detail label="Status">
          {user.suspendedAt ? (
            <StatusBadge tone="negative">
              {`Suspended on ${formatDate(user.suspendedAt)}`}
            </StatusBadge>
          ) : (
            <StatusBadge tone="positive">Active</StatusBadge>
          )}
        </Detail>
        <Detail label="Joined">{formatDate(user.createdAt)}</Detail>
        <Detail label="User ID">{user.userId}</Detail>
      </dl>

      {isSelf ? (
        <p className="text-sm text-muted">This is your account.</p>
      ) : (
        <Button
          size="sm"
          variant="outline"
          className="self-start"
          onPress={() => setConfirmation(statusChange(user))}
        >
          {user.suspendedAt ? "Reactivate account" : "Suspend account"}
        </Button>
      )}

      {confirmation ? (
        <ConfirmDialog
          confirmation={confirmation}
          onClose={() => setConfirmation(null)}
          onDone={onChanged}
        />
      ) : null}
    </section>
  );
}

/** Shows a side of the site if it fits the role, or has records from before. */
function totalGroups(user: AdminUser, totals: UserTotals) {
  const groups = [
    {
      title: "As a customer",
      isRole: user.userType === "customer",
      items: [
        ["Quotes requested", totals.quotesRequested],
        ["Bookings", totals.customerBookings],
        ["Reviews written", totals.reviewsWritten],
      ],
    },
    {
      title: "As a provider",
      isRole: user.userType === "provider",
      items: [
        ["Listings", totals.listings],
        ["Quote requests received", totals.quotesReceived],
        ["Bookings", totals.providerBookings],
        ["Reviews received", totals.reviewsReceived],
        ["Average rating", totals.averageRating?.toFixed(1) ?? "–"],
        ["Reports about their listings", totals.reportsReceived],
      ],
    },
    {
      title: "Moderation",
      isRole: true,
      items: [
        ["Reports sent", totals.reportsSent],
        ["Reports resolved", totals.reportsResolved],
      ],
    },
  ] as const;

  return groups.filter(
    (group) =>
      group.isRole ||
      group.items.some(([, value]) => typeof value === "number" && value > 0),
  );
}

export function UserPage() {
  const userId = Number(useParams().userId);
  const state = useApiData(String(userId), () => getUser(userId));
  const user = state.data?.user;

  return (
    <Page
      title={user ? fullName(user) : "User"}
      description="Account details, totals and activity."
    >
      <Link
        to={paths.admin.users}
        className="flex items-center gap-1.5 self-start text-sm font-medium underline-offset-2 hover:underline"
      >
        <ArrowLeft aria-hidden className="size-4" />
        All users
      </Link>
      <LoadState state={state} notFoundMessage="This user doesn't exist.">
        {(data) => (
          <>
            <AccountPanel user={data.user} onChanged={state.reload} />
            <div className="grid items-start gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {totalGroups(data.user, data.totals).map((group) => (
                <section
                  key={group.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <h2 className="font-medium">{group.title}</h2>
                  <dl className="mt-3 flex flex-col gap-2 text-sm">
                    {group.items.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4">
                        <dt className="text-muted">{label}</dt>
                        <dd className="font-medium tabular-nums">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
            <UserActivity userId={data.user.userId} />
          </>
        )}
      </LoadState>
    </Page>
  );
}
