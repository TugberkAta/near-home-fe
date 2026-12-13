import { Clock } from "lucide-react";
import { EmptyState, Page } from "@/components/page";

/** SRS section 4: providers set their weekly working hours. */
export function WorkingHoursPage() {
  return (
    <Page
      title="Working hours"
      description="The weekly hours customers can book."
    >
      <EmptyState
        icon={Clock}
        title="No working hours set"
        description="Your weekly availability will be managed here."
      />
    </Page>
  );
}
