import { LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";
import { BookingList } from "@/components/booking-list";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { useApiData } from "@/hooks/use-api-data";
import getBookings from "@/services/bookings/getBookings";
import getQuotes from "@/services/quotes/getQuotes";
import { paths } from "@/utils/paths";
import { visitDate } from "@/utils/visit-time";

const UPCOMING_LIMIT = 5;

/** Overview of FR-2.1 and FR-2.2 for the provider. */
export function ProviderDashboardPage() {
  const state = useApiData("dashboard", async () => {
    const [quotes, { bookings }] = await Promise.all([
      getQuotes({ status: "requested", page: 1 }),
      getBookings({ status: "confirmed" }),
    ]);
    return { waiting: quotes.total, bookings };
  });

  return (
    <Page
      title="Dashboard"
      description="Your requests and upcoming visits at a glance."
    >
      <LoadState state={state}>
        {({ waiting, bookings }) => {
          const now = new Date();
          const byStart = [...bookings].reverse();
          const started = byStart.filter((b) => visitDate(b.startsAt) <= now);
          const upcoming = byStart.filter((b) => visitDate(b.startsAt) > now);

          return (
            <>
              <Link
                to={paths.provider.quoteRequests}
                className="max-w-3xl rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-secondary"
              >
                <p className="text-sm text-muted">Requests waiting for you</p>
                <p className="mt-1 text-3xl font-semibold">{waiting}</p>
              </Link>

              {started.length > 0 ? (
                <section className="flex flex-col gap-3">
                  <h2 className="text-lg font-medium">Ready to complete</h2>
                  <BookingList bookings={started} onChanged={state.reload} />
                </section>
              ) : null}

              <section className="flex flex-col gap-3">
                <h2 className="text-lg font-medium">Upcoming visits</h2>
                {upcoming.length === 0 ? (
                  <EmptyState
                    icon={LayoutDashboard}
                    title="Nothing scheduled"
                    description="Accepted quote requests show here as bookings."
                  />
                ) : (
                  <BookingList
                    bookings={upcoming.slice(0, UPCOMING_LIMIT)}
                    onChanged={state.reload}
                  />
                )}
                {upcoming.length > UPCOMING_LIMIT ? (
                  <Link
                    to={paths.provider.schedule}
                    className="text-sm font-medium underline underline-offset-2"
                  >
                    See all in your schedule
                  </Link>
                ) : null}
              </section>
            </>
          );
        }}
      </LoadState>
    </Page>
  );
}
