import { cn } from "@heroui/react";
import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";

/**
 * Native select with its own arrow: browsers place theirs against the edge and
 * ignore padding. `className` styles the select, `wrapperClassName` its size in
 * the surrounding layout.
 */
export function Select({
  className,
  wrapperClassName,
  ...props
}: ComponentProps<"select"> & { wrapperClassName?: string }) {
  return (
    <span className={cn("relative inline-flex", wrapperClassName)}>
      <select
        {...props}
        className={cn("w-full cursor-pointer appearance-none", className, "pr-9")}
      />
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 opacity-70"
      />
    </span>
  );
}
