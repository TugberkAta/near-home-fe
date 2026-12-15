import { Link } from "react-router-dom";
import { LoadError } from "@/components/data-table";
import { Page } from "@/components/page";
import { tradeLabel } from "@/constants/trades";
import { useApiData } from "@/hooks/use-api-data";
import getStats from "@/services/admin/getStats";
import type { Stats } from "@/services/admin/types";
import { paths } from "@/utils/paths";
import { ROLE_LABELS } from "@/utils/user-display";

const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0);

function StatTile({
  label,
  value,
  detail,
  to,
}: {
  label: string;
  value: number | string;
  detail: string;
  /** Leave out when there is no page behind the number. */
  to?: string;
}) {
  const className = "rounded-2xl border border-border bg-surface p-5";
  const content = (
    <>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-3xl font-semibold">{value.toLocaleString("en")}</p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </>
  );

  return to ? (
    <Link
      to={to}
      className={`${className} transition-colors hover:bg-surface-secondary`}
    >
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}

function Breakdown({
  title,
  emptyMessage,
  items,
}: {
  title: string;
  emptyMessage: string;
  items: { id: string; label: string; value: number }[];
}) {
  const max = Math.max(1, ...items.map((item) => item.value));

  return (
    <section className="rounded-2xl border border-border bg-surface p-5">
      <h2 className="font-medium">{title}</h2>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-muted">{emptyMessage}</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {items.map((item) => (
            <li key={item.id}>
              <div className="flex justify-between gap-4 text-sm">
                <span>{item.label}</span>
                <span className="font-medium tabular-nums">
                  {item.value.toLocaleString("en")}
                </span>
              </div>
              <div aria-hidden className="mt-1.5 h-2">
                <div
                  className="h-full rounded-r bg-accent"
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function StatsView({ stats }: { stats: Stats }) {
  const { usersByRole, listingsByTrade, reports, quotes, bookings, reviews } =
    stats;
  const suspended = sum(usersByRole.map((role) => role.suspended));
  const joined = sum(usersByRole.map((role) => role.joinedLast30Days));
  const listings = sum(listingsByTrade.map((trade) => trade.total));
  const published = sum(listingsByTrade.map((trade) => trade.published));
  const unpublished = sum(listingsByTrade.map((trade) => trade.unpublished));

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatTile
          label="Users"
          value={sum(usersByRole.map((role) => role.total))}
          detail={`${joined} joined in the last 30 days`}
          to={paths.admin.users}
        />
        <StatTile
          label="Suspended users"
          value={suspended}
          detail="Can't sign in"
          to={`${paths.admin.users}?status=suspended`}
        />
        <StatTile
          label="Published listings"
          value={published}
          detail={`${unpublished} unpublished, ${listings - published - unpublished} hidden`}
          to={`${paths.admin.listings}?status=published`}
        />
        <StatTile
          label="Open reports"
          value={reports.open}
          detail={`${reports.total} received in total`}
          to={paths.admin.reports}
        />
        <StatTile
          label="Bookings"
          value={bookings.total}
          detail={`From ${quotes.total} quote requests`}
        />
        <StatTile
          label="Average rating"
          value={reviews.averageRating?.toFixed(1) ?? "–"}
          detail={`${reviews.total} ${reviews.total === 1 ? "review" : "reviews"}`}
        />
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Breakdown
          title="Users by role"
          emptyMessage="No users yet."
          items={usersByRole.map((role) => ({
            id: role.userType,
            label: ROLE_LABELS[role.userType],
            value: role.total,
          }))}
        />
        <Breakdown
          title="Listings by trade"
          emptyMessage="No listings yet."
          items={listingsByTrade.map((trade) => ({
            id: trade.trade,
            label: tradeLabel(trade.trade),
            value: trade.total,
          }))}
        />
        <Breakdown
          title="Quotes by status"
          emptyMessage="No quotes yet."
          items={[
            { id: "requested", label: "Requested", value: quotes.requested },
            { id: "accepted", label: "Accepted", value: quotes.accepted },
            { id: "declined", label: "Declined", value: quotes.declined },
          ]}
        />
        <Breakdown
          title="Bookings by status"
          emptyMessage="No bookings yet."
          items={[
            { id: "confirmed", label: "Confirmed", value: bookings.confirmed },
            { id: "completed", label: "Completed", value: bookings.completed },
            { id: "cancelled", label: "Cancelled", value: bookings.cancelled },
          ]}
        />
      </div>
    </>
  );
}

export function OverviewPage() {
  const { data, hasError, reload } = useApiData("stats", getStats);

  return (
    <Page title="Overview" description="Activity across the whole site.">
      {hasError ? (
        <LoadError onRetry={reload} />
      ) : data ? (
        <StatsView stats={data.stats} />
      ) : (
        <p className="text-sm text-muted">Loading…</p>
      )}
    </Page>
  );
}
