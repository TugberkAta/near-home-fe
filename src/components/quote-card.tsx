import type { ReactNode } from "react";
import { StatusBadge } from "@/components/status-badge";
import type { Quote, QuoteStatus } from "@/types/marketplace";
import { formatPrice, formatVisit } from "@/utils/visit-time";

const STATUSES = {
  requested: { tone: "attention", label: "Requested" },
  accepted: { tone: "positive", label: "Accepted" },
  declined: { tone: "neutral", label: "Declined" },
} as const satisfies Record<QuoteStatus, object>;

export function QuoteCard({
  quote,
  counterpart,
  children,
}: {
  quote: Quote;
  counterpart: ReactNode;
  children?: ReactNode;
}) {
  const status = STATUSES[quote.status];

  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-medium">{quote.listingTitle}</h2>
          <p className="text-sm text-muted">{counterpart}</p>
        </div>
        <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
      </div>
      <p className="text-sm font-medium">
        {formatVisit(quote.startsAt, quote.endsAt)}
      </p>
      <p className="text-sm break-words whitespace-pre-line">{quote.message}</p>
      {quote.price !== null || quote.providerMessage ? (
        <div className="rounded-lg bg-surface-secondary px-4 py-3 text-sm">
          {quote.price !== null ? (
            <p className="font-medium">{formatPrice(quote.price)}</p>
          ) : null}
          {quote.providerMessage ? (
            <p className="break-words whitespace-pre-line">
              {quote.providerMessage}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </li>
  );
}
