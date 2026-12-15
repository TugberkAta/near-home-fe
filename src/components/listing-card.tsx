import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Rating } from "@/components/rating";
import { tradeLabel } from "@/constants/trades";
import type { Listing } from "@/types/marketplace";
import { paths } from "@/utils/paths";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      to={paths.service(listing.listingId)}
      className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-secondary"
    >
      <p className="text-xs font-medium text-muted">
        {tradeLabel(listing.trade)}
      </p>
      <h2 className="font-medium break-words">{listing.title}</h2>
      <p className="line-clamp-2 text-sm break-words text-muted">
        {listing.description}
      </p>
      <p className="mt-auto pt-2 text-sm font-medium">{listing.priceGuide}</p>
      <p className="flex items-center gap-1 text-sm text-muted">
        <MapPin aria-hidden className="size-4 shrink-0" />
        {listing.area}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-sm">
        <span>{listing.providerName}</span>
        <Rating average={listing.averageRating} count={listing.reviewCount} />
      </div>
    </Link>
  );
}
