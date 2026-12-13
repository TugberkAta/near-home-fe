import { Star } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** FR-3.1: one review per completed booking. */
export function ReviewsPage() {
  return (
    <Page
      title="Reviews"
      description="Review the visits you have completed."
    >
      <EmptyState
        icon={Star}
        title="Nothing to review yet"
        description="You can leave one review for each completed booking."
      />
    </Page>
  );
}
