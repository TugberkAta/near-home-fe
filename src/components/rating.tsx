import { Star } from "lucide-react";

export function Rating({
  average,
  count,
}: {
  average: number | null;
  count: number;
}) {
  if (average === null) {
    return <span className="text-sm text-muted">No reviews yet</span>;
  }
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star aria-hidden className="size-4 fill-brand text-brand" />
      <span className="sr-only">Rated</span>
      <span className="font-medium">{average.toFixed(1)}</span>
      <span className="text-muted">
        ({count} {count === 1 ? "review" : "reviews"})
      </span>
    </span>
  );
}

export function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5`} className="inline-flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`size-4 ${star <= rating ? "fill-brand text-brand" : "text-border"}`}
        />
      ))}
    </span>
  );
}
