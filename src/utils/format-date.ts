const formatter = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

/** Formats the API's UTC "YYYY-MM-DD HH:mm:ss" dates in the user's time zone. */
export function formatDate(value: string) {
  return formatter.format(new Date(`${value.replace(" ", "T")}Z`));
}
