import { Button } from "@heroui/react";
import { useState, type FormEvent } from "react";
import { LoadState } from "@/components/load-state";
import { Page } from "@/components/page";
import { WeeklyHoursField } from "@/components/weekly-hours";
import { useAuth } from "@/contexts/auth-hooks";
import { useApiData } from "@/hooks/use-api-data";
import getWorkingHours from "@/services/provider/getWorkingHours";
import putWorkingHours from "@/services/provider/putWorkingHours";
import type { WeeklyHours } from "@/types/marketplace";
import { apiErrorMessage } from "@/utils/api-error-message";
import { weeklyHoursError } from "@/utils/weekly-hours-error";

function WorkingHoursForm({ initial }: { initial: WeeklyHours[] }) {
  const { withSession } = useAuth();
  const [hours, setHours] = useState(initial);
  const [isSaving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [isSaved, setSaved] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const problem = weeklyHoursError(hours);
    setError(problem);
    setSaved(false);
    if (problem) return;
    setSaving(true);
    try {
      await withSession(() => putWorkingHours(hours));
      setSaved(true);
    } catch (saveError) {
      setError(apiErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex max-w-2xl flex-col gap-5 rounded-2xl border border-border bg-surface p-6"
    >
      <WeeklyHoursField
        label="Open days"
        value={hours}
        onChange={(value) => {
          setHours(value);
          setSaved(false);
        }}
      />
      <p className="text-sm text-muted">
        Listings can only be booked within these hours. Existing bookings don't
        change.
      </p>
      <div className="flex items-center justify-end gap-4">
        {error ? (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        ) : null}
        <p role="status" className="text-sm text-muted">
          {isSaved ? "Changes saved." : null}
        </p>
        <Button type="submit" isDisabled={isSaving}>
          Save
        </Button>
      </div>
    </form>
  );
}

/** SRS section 4: providers set their weekly working hours. */
export function WorkingHoursPage() {
  const state = useApiData("working-hours", getWorkingHours);

  return (
    <Page title="Working hours" description="The weekly hours customers can book.">
      <LoadState state={state}>
        {({ workingHours }) => <WorkingHoursForm initial={workingHours} />}
      </LoadState>
    </Page>
  );
}
