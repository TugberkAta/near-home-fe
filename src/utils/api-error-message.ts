import { ApiError } from "@/utils/http";

/** Explains the API's 409 codes. */
const CONFLICTS: Record<string, string> = {
  past: "That time has already passed.",
  outside_hours: "That time is outside the listing's weekly hours.",
  overlap: "Another confirmed booking overlaps this time.",
  answered: "This request was already answered.",
  unavailable: "The listing or the customer's account is no longer active.",
  own_listing: "You can't report your own listing.",
  already_reported: "You already reported this listing. We're reviewing it.",
  not_started: "You can complete a visit once it has started.",
  started: "This visit has already started, so you can't cancel it.",
  closed: "This booking was already completed or cancelled.",
  not_reviewable: "You can't review this booking, or already have.",
};

export function apiErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.code in CONFLICTS) return CONFLICTS[error.code];
    if (error.status === 404) return "This is no longer available.";
    const [message] = Object.values(error.fields);
    if (message) return `Check your details: ${message}.`;
  }
  return "That didn't work. Try again, or reload the page.";
}
