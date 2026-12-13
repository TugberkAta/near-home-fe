import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/contexts/auth-hooks";

/**
 * Loads data from the API and loads it again when `key` changes. The previous
 * data stays in place meanwhile, so tables don't flash while filtering.
 */
export function useApiData<T>(key: string, fetcher: () => Promise<T>) {
  const { withSession } = useAuth();
  const [version, setVersion] = useState(0);
  const [data, setData] = useState<T | null>(null);
  const [settled, setSettled] = useState({ request: "", failed: false });
  const request = `${version}:${key}`;

  const latest = useRef({ fetcher, withSession });
  useEffect(() => {
    latest.current = { fetcher, withSession };
  });

  useEffect(() => {
    let isCurrent = true;
    latest.current.withSession(latest.current.fetcher).then(
      (result) => {
        if (!isCurrent) return;
        setData(result);
        setSettled({ request, failed: false });
      },
      () => {
        if (isCurrent) setSettled({ request, failed: true });
      },
    );
    return () => {
      isCurrent = false;
    };
  }, [request]);

  const isLoading = settled.request !== request;

  return {
    data,
    isLoading,
    hasError: !isLoading && settled.failed,
    reload: useCallback(() => setVersion((current) => current + 1), []),
  };
}
