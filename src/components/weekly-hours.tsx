import type { WeeklyHours } from "@/types/marketplace";
import { WEEKDAYS } from "@/utils/visit-time";

const timeClassName =
  "h-9 rounded-lg border border-border bg-surface px-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

export function WeeklyHoursList({ hours }: { hours: WeeklyHours[] }) {
  if (hours.length === 0) {
    return <p className="text-sm text-muted">No weekly hours at the moment.</p>;
  }
  return (
    <dl className="grid max-w-xs grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
      {hours.map((day) => (
        <div key={day.weekday} className="contents">
          <dt className="text-muted">{WEEKDAYS[day.weekday]}</dt>
          <dd className="tabular-nums">
            {day.opensAt}–{day.closesAt}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Pick the open weekdays and one time window for each. */
export function WeeklyHoursField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: WeeklyHours[];
  onChange: (value: WeeklyHours[]) => void;
}) {
  const update = (weekday: number, changes: Partial<WeeklyHours>) =>
    onChange(
      value.map((day) =>
        day.weekday === weekday ? { ...day, ...changes } : day,
      ),
    );

  const toggle = (weekday: number, isOpen: boolean) =>
    onChange(
      isOpen
        ? [...value, { weekday, opensAt: "09:00", closesAt: "17:00" }].sort(
            (a, b) => a.weekday - b.weekday,
          )
        : value.filter((day) => day.weekday !== weekday),
    );

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      {WEEKDAYS.map((name, weekday) => {
        const day = value.find((item) => item.weekday === weekday);
        return (
          <div key={name} className="flex min-h-9 flex-wrap items-center gap-3">
            <label className="flex w-32 items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-accent"
                checked={Boolean(day)}
                onChange={(event) => toggle(weekday, event.target.checked)}
              />
              {name}
            </label>
            {day ? (
              <div className="flex items-center gap-2 text-sm">
                <input
                  type="time"
                  required
                  aria-label={`${name} opens at`}
                  className={timeClassName}
                  value={day.opensAt}
                  onChange={(event) =>
                    update(weekday, { opensAt: event.target.value })
                  }
                />
                to
                <input
                  type="time"
                  required
                  aria-label={`${name} closes at`}
                  className={timeClassName}
                  value={day.closesAt}
                  onChange={(event) =>
                    update(weekday, { closesAt: event.target.value })
                  }
                />
              </div>
            ) : (
              <span className="text-sm text-muted">Closed</span>
            )}
          </div>
        );
      })}
    </fieldset>
  );
}
