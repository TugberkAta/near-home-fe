import { Button } from "@heroui/react";

export function Pagination({
  page,
  total,
  pageSize,
  onPageChange,
}: {
  page: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="flex items-center justify-between gap-4 text-sm text-muted">
      <span>{total} in total</span>
      {pageCount > 1 || page > 1 ? (
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant="outline"
            isDisabled={page <= 1}
            onPress={() => onPageChange(Math.min(page - 1, pageCount))}
          >
            Previous
          </Button>
          <span>
            Page {page} of {pageCount}
          </span>
          <Button
            size="sm"
            variant="outline"
            isDisabled={page >= pageCount}
            onPress={() => onPageChange(page + 1)}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  );
}
