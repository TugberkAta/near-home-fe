const dayFormatter = new Intl.DateTimeFormat("en", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});
const priceFormatter = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
});

export const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/** The API's visit times are local, so they are read without a time zone. */
export function visitDate(value: string) {
  return new Date(value.replace(" ", "T"));
}

export function formatVisit(startsAt: string, endsAt: string) {
  return `${dayFormatter.format(visitDate(startsAt))}, ${startsAt.slice(11, 16)}–${endsAt.slice(11, 16)}`;
}

export function formatPrice(price: number) {
  return priceFormatter.format(price);
}

/** A local date as "YYYY-MM-DD". */
export function isoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, "0")}`;
}

export function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function mondayOf(date: Date) {
  return addDays(date, -((date.getDay() + 6) % 7));
}
