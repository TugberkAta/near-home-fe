const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium" });
const dateTimeFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
});

/** The API's dates are UTC "YYYY-MM-DD HH:mm:ss"; these show local time. */
const parse = (value: string) => new Date(`${value.replace(" ", "T")}Z`);

export function formatDate(value: string) {
  return dateFormatter.format(parse(value));
}

export function formatDateTime(value: string) {
  return dateTimeFormatter.format(parse(value));
}
