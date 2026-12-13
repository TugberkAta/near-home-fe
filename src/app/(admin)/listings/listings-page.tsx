import { Button } from "@heroui/react";
import { useState } from "react";
import { ConfirmDialog, type Confirmation } from "@/components/confirm-dialog";
import { DataTable } from "@/components/data-table";
import { Page } from "@/components/page";
import { StatusBadge } from "@/components/status-badge";
import { SearchFilter, SelectFilter } from "@/components/table-filters";
import { tradeLabel } from "@/constants/trades";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getListings from "@/services/admin/getListings";
import { publishConfirmation, unpublishConfirmation } from "./listing-confirmations";

/** FR-3.3: unpublishing hides a listing and keeps its history. */
export function AdminListingsPage() {
  const filters = useTableFilters();
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const { data, isLoading, hasError, reload } = useApiData(filters.key, () =>
    getListings({
      page: filters.page,
      search: filters.get("search"),
      status: filters.get("status"),
    }),
  );

  return (
    <Page title="All listings" description="Published, unpublished and hidden listings.">
      <div className="flex flex-wrap gap-3">
        <SearchFilter
          label="Search title, area or provider"
          value={filters.get("search")}
          onChange={(value) => filters.update("search", value)}
        />
        <SelectFilter
          label="Status"
          allLabel="Any status"
          value={filters.get("status")}
          options={{
            published: "Published",
            unpublished: "Unpublished",
            hidden: "Hidden",
          }}
          onChange={(value) => filters.update("status", value)}
        />
      </div>

      <DataTable
        label="Listings"
        rows={data?.listings}
        rowKey={(listing) => listing.listingId}
        emptyMessage="No listings match these filters."
        isLoading={isLoading}
        hasError={hasError}
        onRetry={reload}
        page={filters.page}
        total={data?.total ?? 0}
        pageSize={data?.pageSize ?? 1}
        onPageChange={(page) => filters.update("page", String(page))}
        columns={[
          {
            header: "Listing",
            cell: (listing) => (
              <>
                <p className="font-medium">{listing.title}</p>
                <p className="text-muted">{listing.providerName}</p>
              </>
            ),
          },
          { header: "Trade", cell: (listing) => tradeLabel(listing.trade) },
          { header: "Area", cell: (listing) => listing.area },
          { header: "Price guide", cell: (listing) => listing.priceGuide },
          { header: "Open reports", cell: (listing) => listing.openReports },
          {
            header: "Status",
            cell: (listing) =>
              listing.unpublishedAt ? (
                <StatusBadge tone="neutral">Unpublished</StatusBadge>
              ) : listing.isVisible ? (
                <StatusBadge tone="positive">Published</StatusBadge>
              ) : (
                <>
                  <StatusBadge tone="attention">Hidden</StatusBadge>
                  <p className="mt-1 text-muted">
                    Paused, or provider suspended
                  </p>
                </>
              ),
          },
          {
            header: "Actions",
            className: "text-right",
            cell: ({ listingId, title, unpublishedAt }) => (
              <Button
                size="sm"
                variant="outline"
                aria-label={`${unpublishedAt ? "Publish" : "Unpublish"} ${title}`}
                onPress={() =>
                  setConfirmation(
                    unpublishedAt
                      ? publishConfirmation(listingId, title)
                      : unpublishConfirmation(listingId, title),
                  )
                }
              >
                {unpublishedAt ? "Publish" : "Unpublish"}
              </Button>
            ),
          },
        ]}
      />

      {confirmation ? (
        <ConfirmDialog
          confirmation={confirmation}
          onClose={() => setConfirmation(null)}
          onDone={reload}
        />
      ) : null}
    </Page>
  );
}
