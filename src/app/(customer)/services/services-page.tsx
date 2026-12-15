import { Search } from "lucide-react";
import { ListingCard } from "@/components/listing-card";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { Pagination } from "@/components/pagination";
import { ServiceSearch } from "@/components/service-search";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getListings from "@/services/listings/getListings";

/** FR-1.3: results come from the `trade` and `area` query parameters. */
export function ServicesPage() {
  const filters = useTableFilters();
  const state = useApiData(filters.key, () =>
    getListings({
      trade: filters.get("trade"),
      area: filters.get("area"),
      page: filters.page,
    }),
  );

  return (
    <Page title="Find services" description="Filter providers by trade and area.">
      <ServiceSearch variant="page" className="w-full max-w-2xl" />
      <LoadState state={state}>
        {({ listings, total, pageSize }) =>
          listings.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No services found"
              description="Try another trade or a different area."
            />
          ) : (
            <>
              <div
                aria-busy={state.isLoading}
                className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
              >
                {listings.map((listing) => (
                  <ListingCard key={listing.listingId} listing={listing} />
                ))}
              </div>
              <Pagination
                page={filters.page}
                total={total}
                pageSize={pageSize}
                onPageChange={(page) => filters.update("page", String(page))}
              />
            </>
          )
        }
      </LoadState>
    </Page>
  );
}
