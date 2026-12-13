import { Bell } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

export function NotificationsPage() {
  return (
    <Page
      title="Notifications"
      description="Updates about your quotes, bookings and listings."
    >
      <EmptyState
        icon={Bell}
        title="No notifications"
        description="Quote and booking updates will show here."
      />
    </Page>
  );
}
