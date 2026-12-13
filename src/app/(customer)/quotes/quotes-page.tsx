import { MessageSquareQuote } from "lucide-react";
import { Link } from "react-router-dom";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { Pagination } from "@/components/pagination";
import { QuoteCard } from "@/components/quote-card";
import { StatusFilter } from "@/components/status-filter";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getQuotes from "@/services/quotes/getQuotes";
import { paths } from "@/utils/paths";

/** FR-2.1: quotes with status requested, accepted or declined. */
export function QuotesPage() {
  const filters = useTableFilters();
  const status = filters.get("status");
  const state = useApiData(filters.key, () =>
    getQuotes({ status, page: filters.page }),
  );

  return (
    <Page
      title="Quotes"
      description="Follow the quotes you have requested from providers."
    >
      <StatusFilter
        label="Quote status"
        options={{
          "": "All",
          requested: "Requested",
          accepted: "Accepted",
          declined: "Declined",
        }}
        value={status}
        onChange={(value) => filters.update("status", value)}
      />
      <LoadState state={state}>
        {({ quotes, total, pageSize }) =>
          quotes.length === 0 ? (
            <EmptyState
              icon={MessageSquareQuote}
              title="No quotes here"
              description="Find a service and request a quote to get started."
            />
          ) : (
            <>
              <ul className="flex max-w-3xl flex-col gap-4">
                {quotes.map((quote) => (
                  <QuoteCard
                    key={quote.quoteId}
                    quote={quote}
                    counterpart={
                      <Link
                        to={paths.providerProfile(quote.providerId)}
                        className="underline underline-offset-2"
                      >
                        {quote.providerName}
                      </Link>
                    }
                  >
                    {quote.status === "accepted" ? (
                      <Link
                        to={paths.bookings}
                        className="text-sm font-medium underline underline-offset-2"
                      >
                        See the booking
                      </Link>
                    ) : null}
                  </QuoteCard>
                ))}
              </ul>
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
