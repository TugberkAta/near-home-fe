import { CalendarCheck } from "lucide-react";
import { BookingList } from "@/components/booking-list";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { Pagination } from "@/components/pagination";
import { StatusFilter } from "@/components/status-filter";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getBookings from "@/services/bookings/getBookings";

/** FR-2.2: confirmed, completed, cancelled. FR-1.1: contact details show once confirmed. */
export function BookingsPage() {
  const filters = useTableFilters();
  const status = filters.get("status");
  const state = useApiData(filters.key, () =>
    getBookings({ status, page: filters.page }),
  );

  return (
    <Page
      title="Bookings"
      description="Your visits, from confirmation to completion."
    >
      <StatusFilter
        label="Booking status"
        options={{
          "": "All",
          confirmed: "Confirmed",
          completed: "Completed",
          cancelled: "Cancelled",
        }}
        value={status}
        onChange={(value) => filters.update("status", value)}
      />
      <LoadState state={state}>
        {({ bookings, total, pageSize }) =>
          bookings.length === 0 ? (
            <EmptyState
              icon={CalendarCheck}
              title="No bookings here"
              description="An accepted quote becomes a booking, and the provider's contact details unlock here."
            />
          ) : (
            <>
              <BookingList bookings={bookings} onChanged={state.reload} />
              <Pagination
                page={filters.page}
                total={total}
                pageSize={pageSize}
                onPageChange={(page) => filters.update("page", String(page))}
              />
            </>
          )
        }
      </LoadState>
    </Page>
  );
}
