import { Button } from "@heroui/react";
import { Link } from "react-router-dom";
import { Stars } from "@/components/rating";
import { StatusBadge } from "@/components/status-badge";
import { useAuth } from "@/contexts/auth-hooks";
import type { Booking, BookingStatus } from "@/types/marketplace";
import { paths } from "@/utils/paths";
import { formatPrice, formatVisit, visitDate } from "@/utils/visit-time";

const STATUSES = {
  confirmed: { tone: "positive", label: "Confirmed" },
  completed: { tone: "neutral", label: "Completed" },
  cancelled: { tone: "negative", label: "Cancelled" },
} as const satisfies Record<BookingStatus, object>;

export type BookingAction = "complete" | "cancel" | "review";

/** The actions offered match what the API allows each side to do. */
export function BookingCard({
  booking,
  onAction,
}: {
  booking: Booking;
  onAction: (action: BookingAction, booking: Booking) => void;
}) {
  const { user } = useAuth();
  const isProvider = user?.userType === "provider";
  const hasStarted = visitDate(booking.startsAt) <= new Date();
  const isConfirmed = booking.status === "confirmed";
  const status = STATUSES[booking.status];

  const canComplete = isConfirmed && isProvider && hasStarted;
  const canCancel = isConfirmed && (isProvider || !hasStarted);
  const canReview =
    booking.status === "completed" && !isProvider && booking.rating === null;

  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-medium">{booking.listingTitle}</h3>
          <p className="text-sm text-muted">
            {isProvider ? (
              booking.customerName
            ) : (
              <Link
                to={paths.providerProfile(booking.providerId)}
                className="underline underline-offset-2"
              >
                {booking.providerName}
              </Link>
            )}
          </p>
        </div>
        <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
      </div>

      <p className="text-sm font-medium">
        {formatVisit(booking.startsAt, booking.endsAt)} ·{" "}
        {formatPrice(booking.price)}
      </p>
      <p className="text-sm break-words whitespace-pre-line">
        {booking.message}
      </p>
      {booking.providerMessage ? (
        <p className="text-sm break-words whitespace-pre-line text-muted">
          {isProvider ? "You" : booking.providerName}: {booking.providerMessage}
        </p>
      ) : null}

      {booking.status === "cancelled" ? (
        <p className="text-sm text-muted">
          Cancelled by the {booking.cancelledBy}.
        </p>
      ) : (
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {booking.contactPhone ? (
            <a
              href={`tel:${booking.contactPhone}`}
              className="underline underline-offset-2"
            >
              {booking.contactPhone}
            </a>
          ) : null}
          <a
            href={`mailto:${booking.contactEmail}`}
            className="underline underline-offset-2"
          >
            {booking.contactEmail}
          </a>
        </p>
      )}

      {booking.rating !== null ? (
        <div className="flex flex-col gap-1 border-t border-border pt-3">
          <Stars rating={booking.rating} />
          {booking.comment ? (
            <p className="text-sm break-words">{booking.comment}</p>
          ) : null}
        </div>
      ) : null}

      {canComplete || canCancel || canReview ? (
        <div className="flex flex-wrap gap-2">
          {canComplete ? (
            <Button size="sm" onPress={() => onAction("complete", booking)}>
              Mark as completed
            </Button>
          ) : null}
          {canReview ? (
            <Button size="sm" onPress={() => onAction("review", booking)}>
              Write a review
            </Button>
          ) : null}
          {canCancel ? (
            <Button
              size="sm"
              variant="outline"
              onPress={() => onAction("cancel", booking)}
            >
              Cancel booking
            </Button>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}
