import { EmptyState } from "@/components/page";
import { ListingCard } from "@/components/listing-card";
import { Rating, Stars } from "@/components/rating";
import { WeeklyHoursList } from "@/components/weekly-hours";
import { Star, Wrench } from "lucide-react";
import type { Provider } from "@/types/marketplace";
import { formatDate } from "@/utils/format-date";

/** FR-1.1: public, so it never shows a phone number or email. */
export function ProviderProfile({ provider }: { provider: Provider }) {
  return (
    <>
      <section className="grid gap-6 rounded-2xl border border-border bg-surface p-6 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Rating
            average={provider.averageRating}
            count={provider.reviewCount}
          />
          <p className="text-sm break-words whitespace-pre-line">
            {provider.bio || "This provider hasn't added a description yet."}
          </p>
          <p className="text-sm text-muted">
            On NearHome since {formatDate(provider.createdAt)}. Phone and email
            are shared once a booking is confirmed.
          </p>
        </div>
        <div>
          <h2 className="mb-3 font-medium">Working hours</h2>
          <WeeklyHoursList hours={provider.workingHours} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-medium">Services</h2>
        {provider.listings.length === 0 ? (
          <EmptyState
            icon={Wrench}
            title="No services at the moment"
            description="Published services show here."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {provider.listings.map((listing) => (
              <ListingCard key={listing.listingId} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-medium">Reviews</h2>
        {provider.reviews.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No reviews yet"
            description="Customers can leave a review after a completed visit."
          />
        ) : (
          <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-surface px-6">
            {provider.reviews.map((review) => (
              <li key={review.reviewId} className="flex flex-col gap-1 py-4">
                <Stars rating={review.rating} />
                {review.comment ? (
                  <p className="text-sm break-words">{review.comment}</p>
                ) : null}
                <p className="text-sm text-muted">
                  {review.customerName}, {formatDate(review.createdAt)}:{" "}
                  {review.listingTitle}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
