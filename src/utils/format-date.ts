const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium" });
const dateTimeFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
});

const relativeFormatter = new Intl.RelativeTimeFormat("en", {
  numeric: "auto",
});

/** The API's dates are UTC "YYYY-MM-DD HH:mm:ss"; these show local time. */
const parse = (value: string) => new Date(`${value.replace(" ", "T")}Z`);

export function formatDate(value: string) {
  return dateFormatter.format(parse(value));
}

export function formatDateTime(value: string) {
  return dateTimeFormatter.format(parse(value));
}

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

/** Whole calendar days since the date, in local time. */
export function daysAgo(value: string) {
  const day = 24 * 60 * 60 * 1000;
  // rounded, as days are an hour off when the clocks change
  return Math.round((startOfDay(new Date()) - startOfDay(parse(value))) / day);
}

/** "5 minutes ago", "yesterday", or the date after a week. */
export function formatTimeAgo(value: string) {
  const days = daysAgo(value);
  if (days >= 7) return formatDate(value);
  if (days >= 1) return relativeFormatter.format(-days, "day");

  const minutes = Math.floor((Date.now() - parse(value).getTime()) / 60_000);
  if (minutes < 1) return "just now";
  return minutes < 60
    ? relativeFormatter.format(-minutes, "minute")
    : relativeFormatter.format(-Math.floor(minutes / 60), "hour");
}
