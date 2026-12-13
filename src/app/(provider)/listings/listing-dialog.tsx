import { useState } from "react";
import { FormDialog } from "@/components/form-dialog";
import { Select } from "@/components/select";
import { TextArea } from "@/components/text-area";
import { TextField } from "@/components/text-field";
import { WeeklyHoursField } from "@/components/weekly-hours";
import { TRADES } from "@/constants/trades";
import saveListing from "@/services/provider/saveListing";
import type { OwnListing, WeeklyHours } from "@/types/marketplace";
import { weeklyHoursError } from "@/utils/weekly-hours-error";

/** FR-1.2: trade, area, price guide and weekly time slots. */
export function ListingDialog({
  listing,
  defaultHours,
  onClose,
  onDone,
}: {
  /** The listing to edit; leave out to create one. */
  listing?: OwnListing;
  defaultHours: WeeklyHours[];
  onClose: () => void;
  onDone: () => void;
}) {
  const [timeSlots, setTimeSlots] = useState(
    listing?.timeSlots ?? defaultHours,
  );
  const hoursError = weeklyHoursError(timeSlots);
  const [showHoursError, setShowHoursError] = useState(false);

  return (
    <FormDialog
      title={listing ? "Edit listing" : "New listing"}
      submitLabel={listing ? "Save changes" : "Publish listing"}
      errorMessage={showHoursError ? hoursError : ""}
      canSubmit={() => {
        setShowHoursError(true);
        return !hoursError;
      }}
      onClose={onClose}
      onDone={onDone}
      onSubmit={(form) => {
        const text = (name: string) => String(form.get(name)).trim();
        return saveListing(
          {
            title: text("title"),
            description: text("description"),
            trade: text("trade"),
            area: text("area"),
            priceGuide: text("priceGuide"),
            timeSlots,
          },
          listing?.listingId,
        );
      }}
    >
      <TextField
        id="listing-title"
        name="title"
        label="Title"
        defaultValue={listing?.title}
        maxLength={100}
        required
      />
      <TextArea
        id="listing-description"
        name="description"
        label="Description"
        defaultValue={listing?.description}
        maxLength={2000}
        required
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="listing-trade" className="text-sm font-medium">
            Trade
            <span aria-hidden className="ml-0.5 text-danger">
              *
            </span>
          </label>
          <Select
            id="listing-trade"
            name="trade"
            defaultValue={listing?.trade ?? ""}
            required
            className="h-10 rounded-lg border border-border bg-surface pl-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option value="" disabled>
              Choose a trade
            </option>
            {TRADES.map((trade) => (
              <option key={trade.id} value={trade.id}>
                {trade.label}
              </option>
            ))}
          </Select>
        </div>
        <TextField
          id="listing-area"
          name="area"
          label="Service area"
          defaultValue={listing?.area}
          maxLength={100}
          required
        />
      </div>
      <TextField
        id="listing-price"
        name="priceGuide"
        label="Price guide"
        placeholder="From $40 per hour"
        defaultValue={listing?.priceGuide}
        maxLength={100}
        required
      />
      <WeeklyHoursField
        label="Weekly time slots"
        value={timeSlots}
        onChange={setTimeSlots}
      />
    </FormDialog>
  );
}
