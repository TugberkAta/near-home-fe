import { useSearchParams } from "react-router-dom";

/** Table filters and page number, kept in the URL. */
export function useTableFilters() {
  const [params, setParams] = useSearchParams();

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    // a new filter starts again at the first page
    if (key !== "page") next.delete("page");
    setParams(next);
  };

  return {
    get: (key: string) => params.get(key) ?? "",
    page: Math.max(1, Math.floor(Number(params.get("page"))) || 1),
    update,
    key: params.toString(),
  };
}
