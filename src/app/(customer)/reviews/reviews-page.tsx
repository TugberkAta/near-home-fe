import { Star } from "lucide-react";
import { BookingList } from "@/components/booking-list";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { Pagination } from "@/components/pagination";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getBookings from "@/services/bookings/getBookings";

/** FR-3.1: one review per completed booking. */
export function ReviewsPage() {
  const filters = useTableFilters();
  const state = useApiData(filters.key, () =>
    getBookings({ status: "completed", page: filters.page }),
  );

  return (
    <Page title="Reviews" description="Review the visits you have completed.">
      <LoadState state={state}>
        {({ bookings, total, pageSize }) =>
          bookings.length === 0 ? (
            <EmptyState
              icon={Star}
              title="Nothing to review yet"
              description="You can leave one review for each completed booking."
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
