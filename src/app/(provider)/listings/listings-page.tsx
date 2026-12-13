import { Wrench } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** FR-1.2: trade, area, price guide, weekly time slots. */
export function ProviderListingsPage() {
  return (
    <Page
      title="Listings"
      description="The services customers can find and request."
    >
      <EmptyState
        icon={Wrench}
        title="No listings yet"
        description="Each listing has a trade, a service area, a price guide and weekly time slots."
      />
    </Page>
  );
}
