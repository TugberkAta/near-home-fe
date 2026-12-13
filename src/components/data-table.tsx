import { Button, cn } from "@heroui/react";
import type { ReactNode } from "react";

export interface Column<Row> {
  header: string;
  cell: (row: Row) => ReactNode;
  className?: string;
}

interface DataTableProps<Row> {
  label: string;
  columns: Column<Row>[];
  rows: Row[] | undefined;
  rowKey: (row: Row) => number;
  emptyMessage: string;
  isLoading: boolean;
  hasError: boolean;
  onRetry: () => void;
  page: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function DataTable<Row>({
  label,
  columns,
  rows,
  rowKey,
  emptyMessage,
  isLoading,
  hasError,
  onRetry,
  page,
  total,
  pageSize,
  onPageChange,
}: DataTableProps<Row>) {
  if (hasError) return <LoadError onRetry={onRetry} />;

  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div aria-busy={isLoading} className="flex flex-col gap-3">
      <div
        className={cn(
          "overflow-x-auto rounded-2xl border border-border transition-opacity",
          isLoading && "opacity-60",
        )}
      >
        <table aria-label={label} className="w-full min-w-3xl text-left text-sm">
          <thead className="bg-surface-secondary text-muted">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.header}
                  scope="col"
                  className={cn("px-4 py-3 font-medium", column.className)}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows?.map((row) => (
              <tr key={rowKey(row)} className="border-t border-border">
                {columns.map((column) => (
                  <td
                    key={column.header}
                    className={cn("px-4 py-3 align-top", column.className)}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
            {!rows?.length ? (
              <tr className="border-t border-border">
                <td
                  colSpan={columns.length}
                  className="px-4 py-12 text-center text-muted"
                >
                  {rows ? emptyMessage : "Loading…"}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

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
    </div>
  );
}

export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-2xl border border-border px-6 py-12 text-sm"
    >
      <p>Couldn't load this data.</p>
      <Button size="sm" variant="outline" onPress={onRetry}>
        Try again
      </Button>
    </div>
  );
}
