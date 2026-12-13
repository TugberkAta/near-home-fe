import { Button } from "@heroui/react";
import { MessageSquareQuote } from "lucide-react";
import { useState } from "react";
import { FormDialog } from "@/components/form-dialog";
import { LoadState } from "@/components/load-state";
import { EmptyState, Page } from "@/components/page";
import { Pagination } from "@/components/pagination";
import { QuoteCard } from "@/components/quote-card";
import { StatusFilter } from "@/components/status-filter";
import { TextArea } from "@/components/text-area";
import { TextField } from "@/components/text-field";
import { useApiData } from "@/hooks/use-api-data";
import { useTableFilters } from "@/hooks/use-table-filters";
import getQuotes from "@/services/quotes/getQuotes";
import putQuoteAcceptance from "@/services/quotes/putQuoteAcceptance";
import putQuoteDecline from "@/services/quotes/putQuoteDecline";
import type { Quote } from "@/types/marketplace";
import { formatVisit } from "@/utils/visit-time";

/** FR-2.1, FR-2.3: the API refuses to accept a quote that overlaps a booking. */
export function QuoteRequestsPage() {
  const filters = useTableFilters();
  const status = filters.get("status") || "requested";
  const state = useApiData(filters.key, () =>
    getQuotes({ status, page: filters.page }),
  );
  const [answering, setAnswering] = useState<{
    quote: Quote;
    isAccepting: boolean;
  } | null>(null);

  return (
    <Page
      title="Quote requests"
      description="Accept or decline requests from customers."
    >
      <StatusFilter
        label="Request status"
        options={{
          requested: "Waiting for you",
          accepted: "Accepted",
          declined: "Declined",
        }}
        value={status}
        onChange={(value) =>
          filters.update("status", value === "requested" ? "" : value)
        }
      />
      <LoadState state={state}>
        {({ quotes, total, pageSize }) =>
          quotes.length === 0 ? (
            <EmptyState
              icon={MessageSquareQuote}
              title="No quote requests"
              description="Customer requests for your listings will show here."
            />
          ) : (
            <>
              <ul className="flex max-w-3xl flex-col gap-4">
                {quotes.map((quote) => (
                  <QuoteCard
                    key={quote.quoteId}
                    quote={quote}
                    counterpart={quote.customerName}
                  >
                    {quote.status === "requested" ? (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onPress={() =>
                            setAnswering({ quote, isAccepting: true })
                          }
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onPress={() =>
                            setAnswering({ quote, isAccepting: false })
                          }
                        >
                          Decline
                        </Button>
                      </div>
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

      {answering ? (
        <FormDialog
          title={
            answering.isAccepting ? "Accept this request" : "Decline this request"
          }
          description={`${answering.quote.customerName}, ${formatVisit(answering.quote.startsAt, answering.quote.endsAt)}.${
            answering.isAccepting
              ? " Accepting confirms the booking and shares your phone and email."
              : ""
          }`}
          submitLabel={
            answering.isAccepting ? "Accept and book" : "Decline request"
          }
          onClose={() => setAnswering(null)}
          onDone={state.reload}
          onSubmit={(form) => {
            const { quoteId } = answering.quote;
            const message = String(form.get("message")).trim();
            return answering.isAccepting
              ? putQuoteAcceptance(quoteId, {
                  price: Number(form.get("price")),
                  message,
                })
              : putQuoteDecline(quoteId, message);
          }}
        >
          {answering.isAccepting ? (
            <TextField
              id="answer-price"
              name="price"
              label="Price in USD"
              type="number"
              min={0}
              max={99999999}
              step="0.01"
              required
            />
          ) : null}
          <TextArea
            id="answer-message"
            name="message"
            label="Message (optional)"
            maxLength={1000}
          />
        </FormDialog>
      ) : null}
    </Page>
  );
}
