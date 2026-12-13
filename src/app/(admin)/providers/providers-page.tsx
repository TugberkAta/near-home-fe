import { Users } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** SRS section 4: administrators oversee provider seeding. */
export function ProvidersPage() {
  return (
    <Page
      title="Providers"
      description="Service providers on the platform."
    >
      <EmptyState
        icon={Users}
        title="No providers yet"
        description="Seeded and registered providers will show here."
      />
    </Page>
  );
}
