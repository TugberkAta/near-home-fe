import { cn } from "@heroui/react";
import type { ComponentProps } from "react";

export function TextField({
  id,
  label,
  error,
  hint,
  className,
  ...inputProps
}: ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}) {
  const messageId = `${id}-message`;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {inputProps["aria-required"] || inputProps.required ? (
          <span aria-hidden className="ml-0.5 text-danger">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? messageId : undefined}
        className="h-10 rounded-lg border border-border bg-surface px-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 read-only:bg-surface-secondary read-only:text-muted aria-invalid:border-danger"
        {...inputProps}
      />
      {error || hint ? (
        <p
          id={messageId}
          className={cn("text-xs", error ? "text-danger" : "text-muted")}
        >
          {error ?? hint}
        </p>
      ) : null}
    </div>
  );
}
