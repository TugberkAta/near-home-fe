import { Button } from "@heroui/react";
import { Plus, Wrench } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog, type Confirmation } from "@/components/confirm-dialog";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { StatusBadge } from "@/components/status-badge";
import { WeeklyHoursList } from "@/components/weekly-hours";
import { tradeLabel } from "@/constants/trades";
import { useApiData } from "@/hooks/use-api-data";
import getOwnListings from "@/services/provider/getOwnListings";
import getWorkingHours from "@/services/provider/getWorkingHours";
import putListingPause from "@/services/provider/putListingPause";
import type { OwnListing } from "@/types/marketplace";
import { ListingDialog } from "./listing-dialog";

function pauseConfirmation(listing: OwnListing): Confirmation {
  const isPaused = Boolean(listing.pausedAt);
  return {
    title: isPaused
      ? `Show "${listing.title}" again?`
      : `Pause "${listing.title}"?`,
    description: isPaused
      ? "Customers will be able to find and request it."
      : "Customers won't find it, and you can't accept its open requests until you resume it. Confirmed bookings stay.",
    confirmLabel: isPaused ? "Resume" : "Pause",
    action: () => putListingPause(listing.listingId, !isPaused),
  };
}

function ListingStatus({ listing }: { listing: OwnListing }) {
  if (listing.unpublishedAt) {
    return <StatusBadge tone="negative">Unpublished by an admin</StatusBadge>;
  }
  return listing.pausedAt ? (
    <StatusBadge tone="neutral">Paused</StatusBadge>
  ) : (
    <StatusBadge tone="positive">Published</StatusBadge>
  );
}

export function ProviderListingsPage() {
  const state = useApiData("own-listings", async () => {
    const [{ listings }, { workingHours }] = await Promise.all([
      getOwnListings(),
      getWorkingHours(),
    ]);
    return { listings, workingHours };
  });
  const [editing, setEditing] = useState<OwnListing | "new" | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  return (
    <Page
      title="Listings"
      description="The services customers can find and request."
    >
      <LoadState state={state}>
        {({ listings, workingHours }) => (
          <>
            <Button className="self-start" onPress={() => setEditing("new")}>
              <Plus aria-hidden className="size-4" />
              New listing
            </Button>

            {listings.length === 0 ? (
              <EmptyState
                icon={Wrench}
                title="No listings yet"
                description="Each listing has a trade, a service area, a price guide and weekly time slots."
              />
            ) : (
              <ul className="grid gap-4 lg:grid-cols-2">
                {listings.map((listing) => (
                  <li
                    key={listing.listingId}
                    className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="font-medium break-words">
                          {listing.title}
                        </h2>
                        <p className="text-sm text-muted">
                          {tradeLabel(listing.trade)}, {listing.area}
                        </p>
                      </div>
                      <ListingStatus listing={listing} />
                    </div>
                    <p className="text-sm break-words whitespace-pre-line">
                      {listing.description}
                    </p>
                    <p className="text-sm font-medium">{listing.priceGuide}</p>
                    <WeeklyHoursList hours={listing.timeSlots} />
                    <div className="mt-auto flex gap-2 pt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`Edit ${listing.title}`}
                        onPress={() => setEditing(listing)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`${listing.pausedAt ? "Resume" : "Pause"} ${listing.title}`}
                        onPress={() =>
                          setConfirmation(pauseConfirmation(listing))
                        }
                      >
                        {listing.pausedAt ? "Resume" : "Pause"}
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {editing ? (
              <ListingDialog
                listing={editing === "new" ? undefined : editing}
                defaultHours={workingHours}
                onClose={() => setEditing(null)}
                onDone={state.reload}
              />
            ) : null}
          </>
        )}
      </LoadState>

      {confirmation ? (
        <ConfirmDialog
          confirmation={confirmation}
          onClose={() => setConfirmation(null)}
          onDone={state.reload}
        />
      ) : null}
    </Page>
  );
}
