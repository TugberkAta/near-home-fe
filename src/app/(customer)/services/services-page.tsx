import { Search } from "lucide-react";
import { EmptyState, Page } from "@/components/page";
import { ServiceSearch } from "@/components/service-search";

/** FR-1.3: results come from the `trade` and `area` query parameters. */
export function ServicesPage() {
  return (
    <Page
      title="Find services"
      description="Filter providers by trade and area."
    >
      <ServiceSearch variant="page" className="w-full max-w-2xl" />
      <EmptyState
        icon={Search}
        title="No listings yet"
        description="Provider listings will show here once the listings API is ready."
      />
    </Page>
  );
}
