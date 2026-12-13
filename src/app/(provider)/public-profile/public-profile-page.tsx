import { IdCard } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** FR-1.1: contact details stay hidden. FR-3.2: rating is computed from reviews. */
export function PublicProfilePage() {
  return (
    <Page
      title="Public profile"
      description="What customers see before they book."
    >
      <EmptyState
        icon={IdCard}
        title="Your profile is empty"
        description="Phone and email stay hidden here until a booking is confirmed."
      />
    </Page>
  );
}
