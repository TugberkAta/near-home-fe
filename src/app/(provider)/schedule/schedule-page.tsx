import { Button } from "@heroui/react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { BookingList } from "@/components/booking-list";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { useApiData } from "@/hooks/use-api-data";
import getBookings from "@/services/bookings/getBookings";
import { addDays, isoDate, mondayOf, visitDate } from "@/utils/visit-time";

const dayFormatter = new Intl.DateTimeFormat("en", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

function weekStart(value: string | null) {
  const date = value ? visitDate(`${value} 00:00:00`) : new Date();
  return mondayOf(Number.isNaN(date.getTime()) ? new Date() : date);
}

/** FR-2.2: the provider's week, grouped by day. */
export function SchedulePage() {
  const [params, setParams] = useSearchParams();
  const monday = weekStart(params.get("week"));
  const from = isoDate(monday);
  const state = useApiData(from, () =>
    getBookings({ from, to: isoDate(addDays(monday, 7)) }),
  );
  const showWeek = (date: Date) => setParams({ week: isoDate(date) });

  return (
    <Page title="Schedule" description="Your bookings, week by week.">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          isIconOnly
          size="sm"
          variant="outline"
          aria-label="Previous week"
          onPress={() => showWeek(addDays(monday, -7))}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          isIconOnly
          size="sm"
          variant="outline"
          aria-label="Next week"
          onPress={() => showWeek(addDays(monday, 7))}
        >
          <ChevronRight className="size-4" />
        </Button>
        <Button size="sm" variant="outline" onPress={() => setParams({})}>
          This week
        </Button>
        <p aria-live="polite" className="ml-2 text-sm font-medium">
          {dayFormatter.formatRange(monday, addDays(monday, 6))}
        </p>
      </div>

      <LoadState state={state}>
        {({ bookings }) => {
          const days = Array.from({ length: 7 }, (_, index) => {
            const date = addDays(monday, index);
            return {
              date,
              bookings: bookings
                .filter((booking) => booking.startsAt.startsWith(isoDate(date)))
                .sort((a, b) => a.startsAt.localeCompare(b.startsAt)),
            };
          }).filter((day) => day.bookings.length > 0);

          return days.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="No bookings this week"
              description="Accepted quotes are added to your week automatically."
            />
          ) : (
            days.map((day) => (
              <section
                key={isoDate(day.date)}
                className="flex flex-col gap-3"
              >
                <h2 className="font-medium">{dayFormatter.format(day.date)}</h2>
                <BookingList
                  bookings={day.bookings}
                  onChanged={state.reload}
                />
              </section>
            ))
          );
        }}
      </LoadState>
    </Page>
  );
}
