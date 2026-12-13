import { SlidersHorizontal } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** SRS section 4: administrators oversee system configuration. */
export function ConfigurationPage() {
  return (
    <Page
      title="Configuration"
      description="Trades and service areas used across the platform."
    >
      <EmptyState
        icon={SlidersHorizontal}
        title="Nothing configured"
        description="Trades and service areas will be managed here."
      />
    </Page>
  );
}
