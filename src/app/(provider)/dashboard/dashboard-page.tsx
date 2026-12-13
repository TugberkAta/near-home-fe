import { LayoutDashboard } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** Overview of FR-2.1 and FR-2.2 for the provider. */
export function ProviderDashboardPage() {
  return (
    <Page
      title="Dashboard"
      description="Your requests and upcoming visits at a glance."
    >
      <EmptyState
        icon={LayoutDashboard}
        title="Nothing scheduled"
        description="New quote requests and upcoming bookings will show here."
      />
    </Page>
  );
}
