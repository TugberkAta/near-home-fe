import { CalendarCheck } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** FR-2.2: confirmed, completed, cancelled. FR-1.1: contact details show once confirmed. */
export function BookingsPage() {
  return (
    <Page
      title="Bookings"
      description="Your visits, from confirmation to completion."
    >
      <EmptyState
        icon={CalendarCheck}
        title="No bookings yet"
        description="An accepted quote becomes a booking, and the provider's contact details unlock here."
      />
    </Page>
  );
}
