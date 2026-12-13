import { MessageSquareQuote } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** FR-2.1: quotes with status requested, accepted or declined. */
export function QuotesPage() {
  return (
    <Page
      title="Quotes"
      description="Follow the quotes you have requested from providers."
    >
      <EmptyState
        icon={MessageSquareQuote}
        title="No quotes yet"
        description="Quotes you request appear here as requested, accepted or declined."
      />
    </Page>
  );
}
