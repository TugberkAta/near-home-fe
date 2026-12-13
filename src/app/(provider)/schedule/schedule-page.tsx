import { CalendarDays } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** FR-2.2, plus the weekly calendar stretch goal. */
export function SchedulePage() {
  return (
    <Page
      title="Schedule"
      description="Your confirmed bookings, week by week."
    >
      <EmptyState
        icon={CalendarDays}
        title="No confirmed bookings"
        description="Accepted quotes are added to your week automatically."
      />
    </Page>
  );
}
