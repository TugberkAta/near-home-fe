import { useState } from "react";
import { BookingCard, type BookingAction } from "@/components/booking-card";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { FormDialog } from "@/components/form-dialog";
import { TextArea } from "@/components/text-area";
import postReview from "@/services/bookings/postReview";
import putBookingStatus from "@/services/bookings/putBookingStatus";
import type { Booking } from "@/types/marketplace";
import { formatVisit } from "@/utils/visit-time";

/** Booking cards with the dialogs for completing, cancelling and reviewing. */
export function BookingList({
  bookings,
  onChanged,
}: {
  bookings: Booking[];
  onChanged: () => void;
}) {
  const [open, setOpen] = useState<{
    action: BookingAction;
    booking: Booking;
  } | null>(null);
  const close = () => setOpen(null);

  return (
    <>
      <ul className="flex max-w-3xl flex-col gap-4">
        {bookings.map((booking) => (
          <BookingCard
            key={booking.bookingId}
            booking={booking}
            onAction={(action, selected) =>
              setOpen({ action, booking: selected })
            }
          />
        ))}
      </ul>

      {open?.action === "review" ? (
        <FormDialog
          title={`Review ${open.booking.providerName}`}
          description={`${open.booking.listingTitle}, ${formatVisit(open.booking.startsAt, open.booking.endsAt)}. Reviews are public and can't be changed later.`}
          submitLabel="Post review"
          onClose={close}
          onDone={onChanged}
          onSubmit={(form) =>
            postReview(open.booking.bookingId, {
              rating: Number(form.get("rating")),
              comment: String(form.get("comment")).trim(),
            })
          }
        >
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Rating</legend>
            <div className="flex flex-wrap gap-4">
              {[1, 2, 3, 4, 5].map((rating) => (
                <label key={rating} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="rating"
                    value={rating}
                    required
                    className="size-4 accent-accent"
                  />
                  {rating} {rating === 1 ? "star" : "stars"}
                </label>
              ))}
            </div>
          </fieldset>
          <TextArea
            id="review-comment"
            name="comment"
            label="Comment (optional)"
            maxLength={1000}
          />
        </FormDialog>
      ) : null}

      {open && open.action !== "review" ? (
        <ConfirmDialog
          confirmation={
            open.action === "complete"
              ? {
                  title: "Mark this visit as completed?",
                  description:
                    "The customer can then leave a review. This can't be undone.",
                  confirmLabel: "Mark as completed",
                  action: () =>
                    putBookingStatus(open.booking.bookingId, "completed"),
                }
              : {
                  title: "Cancel this booking?",
                  description: `${open.booking.listingTitle}, ${formatVisit(open.booking.startsAt, open.booking.endsAt)}. This can't be undone.`,
                  confirmLabel: "Cancel booking",
                  cancelLabel: "Keep booking",
                  isDestructive: true,
                  action: () =>
                    putBookingStatus(open.booking.bookingId, "cancelled"),
                }
          }
          onClose={close}
          onDone={onChanged}
        />
      ) : null}
    </>
  );
}
