import type { WeeklyHours } from "@/types/marketplace";
import { WEEKDAYS } from "@/utils/visit-time";

/** Why these hours can't be saved, or an empty string. */
export function weeklyHoursError(hours: WeeklyHours[]) {
  if (hours.length === 0) return "Choose at least one day.";
  const reversed = hours.find((day) => day.opensAt >= day.closesAt);
  return reversed
    ? `${WEEKDAYS[reversed.weekday]} must close after it opens.`
    : "";
}
