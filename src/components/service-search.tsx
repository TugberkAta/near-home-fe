import { cn } from "@heroui/react";
import { Search } from "lucide-react";
import type { FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Select } from "@/components/select";
import { TRADES } from "@/constants/trades";
import { paths } from "@/utils/paths";

/** Search by trade and area, the two filters FR-1.3 requires. */
export function ServiceSearch({
  variant,
  className,
}: {
  variant: "navbar" | "page";
  className?: string;
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const trade = searchParams.get("trade") ?? "";
  const area = searchParams.get("area") ?? "";
  const isNavbar = variant === "navbar";

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = new URLSearchParams();
    for (const key of ["trade", "area"]) {
      const value = String(form.get(key) ?? "").trim();
      if (value) next.set(key, value);
    }
    navigate({ pathname: paths.services, search: next.toString() });
  };

  const fieldClassName = cn(
    "h-full min-w-0 bg-transparent px-3 text-sm outline-none",
    isNavbar
      ? "text-white placeholder:text-sidebar-foreground/60"
      : "flex-1 placeholder:text-muted",
  );

  return (
    <form
      // remount so the fields follow the URL (back button, navbar search)
      key={`${trade}|${area}`}
      role="search"
      aria-label={isNavbar ? "Quick service search" : "Service search"}
      onSubmit={onSubmit}
      className={cn(
        "flex items-center overflow-hidden rounded-lg border focus-within:ring-2 focus-within:ring-brand",
        isNavbar
          ? "h-9 border-sidebar-border bg-sidebar"
          : "h-11 border-border bg-surface",
        className,
      )}
    >
      <Select
        name="trade"
        aria-label="Trade"
        defaultValue={trade}
        wrapperClassName={cn("h-full min-w-0", isNavbar ? "w-44" : "flex-1")}
        className={cn(fieldClassName, isNavbar && "[&>option]:text-black")}
      >
        <option value="">All trades</option>
        {TRADES.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </Select>
      <span
        aria-hidden
        className={cn("h-5 w-px", isNavbar ? "bg-sidebar-border" : "bg-border")}
      />
      <input
        name="area"
        aria-label="Area"
        placeholder="Area"
        defaultValue={area}
        className={cn(fieldClassName, isNavbar && "w-40")}
      />
      <button
        type="submit"
        aria-label="Search services"
        className={cn(
          "flex h-full w-10 shrink-0 items-center justify-center transition-colors",
          isNavbar
            ? "text-sidebar-foreground hover:bg-sidebar-accent"
            : "bg-accent text-accent-foreground hover:bg-accent-hover",
        )}
      >
        <Search className="size-4" />
      </button>
    </form>
  );
}
