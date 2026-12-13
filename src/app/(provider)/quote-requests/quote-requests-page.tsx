import { MessageSquareQuote } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** FR-2.1, FR-2.3: accepting must fail when it overlaps a confirmed booking. */
export function QuoteRequestsPage() {
  return (
    <Page
      title="Quote requests"
      description="Accept or decline requests from customers."
    >
      <EmptyState
        icon={MessageSquareQuote}
        title="No quote requests"
        description="Customer requests for your listings will show here."
      />
    </Page>
  );
}
