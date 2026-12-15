import { DataTable } from "@/components/data-table";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getUserActivity from "@/services/admin/getUserActivity";
import type { UserEventType } from "@/services/admin/types";
import { formatDateTime } from "@/utils/format-date";

const EVENT_LABELS: Record<UserEventType, string> = {
  listing_created: "Created a listing",
  quote_requested: "Requested a quote",
  quote_accepted: "Accepted a quote request",
  quote_declined: "Declined a quote request",
  booking_completed: "Completed a booking",
  booking_cancelled: "Cancelled a booking",
  review_written: "Wrote a review",
  listing_reported: "Reported a listing",
  report_dismissed: "Dismissed a report",
  report_actioned: "Unpublished a reported listing",
};

export function UserActivity({ userId }: { userId: number }) {
  const { page, update } = useTableFilters();
  const { data, isLoading, hasError, reload } = useApiData(
    `${userId}:${page}`,
    () => getUserActivity(userId, page),
  );

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-medium">Activity</h2>
      <DataTable
        label="Activity"
        rows={data?.activity.map((event, index) => ({ ...event, index }))}
        rowKey={(event) => event.index}
        emptyMessage="No activity yet."
        isLoading={isLoading}
        hasError={hasError}
        onRetry={reload}
        page={page}
        total={data?.total ?? 0}
        pageSize={data?.pageSize ?? 1}
        onPageChange={(next) => update("page", String(next))}
        columns={[
          { header: "Action", cell: (event) => EVENT_LABELS[event.type] },
          { header: "Listing", cell: (event) => event.listingTitle },
          {
            header: "Date",
            cell: (event) => formatDateTime(event.occurredAt),
          },
        ]}
      />
    </section>
  );
}
