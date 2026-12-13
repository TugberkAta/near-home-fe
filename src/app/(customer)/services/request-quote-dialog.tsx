import { FormDialog } from "@/components/form-dialog";
import { TextArea } from "@/components/text-area";
import { TextField } from "@/components/text-field";
import { WeeklyHoursList } from "@/components/weekly-hours";
import postQuote from "@/services/listings/postQuote";
import type { Listing } from "@/types/marketplace";
import { isoDate } from "@/utils/visit-time";

export function RequestQuoteDialog({
  listing,
  onClose,
  onDone,
}: {
  listing: Listing;
  onClose: () => void;
  onDone: () => void;
}) {
  return (
    <FormDialog
      title="Request a quote"
      description={`If ${listing.providerName} accepts, the visit is booked at the price they set. You can cancel it until it starts.`}
      submitLabel="Send request"
      onClose={onClose}
      onDone={onDone}
      onSubmit={(form) =>
        postQuote(listing.listingId, {
          message: String(form.get("message")).trim(),
          date: String(form.get("date")),
          startTime: String(form.get("startTime")),
          endTime: String(form.get("endTime")),
        })
      }
    >
      <TextArea
        id="quote-message"
        name="message"
        label="What do you need done?"
        required
        maxLength={1000}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <TextField
          id="quote-date"
          name="date"
          label="Date"
          type="date"
          min={isoDate(new Date())}
          required
        />
        <TextField
          id="quote-start"
          name="startTime"
          label="From"
          type="time"
          required
        />
        <TextField
          id="quote-end"
          name="endTime"
          label="To"
          type="time"
          required
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Weekly hours</p>
        <WeeklyHoursList hours={listing.timeSlots} />
      </div>
    </FormDialog>
  );
}
