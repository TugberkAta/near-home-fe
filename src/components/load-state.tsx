import { Button } from "@heroui/react";
import type { ReactNode } from "react";
import { LoadError } from "@/components/data-table";

interface ApiState<T> {
  data: T | null;
  hasError: boolean;
  isNotFound: boolean;
  reload: () => void;
}

/** Shows loading, failure and "not found" until there is data to render. */
export function LoadState<T>({
  state,
  notFoundMessage = "This page is no longer available.",
  children,
}: {
  state: ApiState<T>;
  notFoundMessage?: string;
  children: (data: T) => ReactNode;
}) {
  if (state.isNotFound) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border px-6 py-12 text-sm">
        <p>{notFoundMessage}</p>
        <Button size="sm" variant="outline" onPress={() => history.back()}>
          Go back
        </Button>
      </div>
    );
  }
  if (state.hasError) return <LoadError onRetry={state.reload} />;
  if (!state.data) return <p className="text-sm text-muted">Loading…</p>;
  return <>{children(state.data)}</>;
}
