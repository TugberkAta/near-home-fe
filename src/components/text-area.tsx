import type { ComponentProps } from "react";

export function TextArea({
  id,
  label,
  ...textareaProps
}: ComponentProps<"textarea"> & { id: string; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {textareaProps.required ? (
          <span aria-hidden className="ml-0.5 text-danger">
            *
          </span>
        ) : null}
      </label>
      <textarea
        id={id}
        rows={4}
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
        {...textareaProps}
      />
    </div>
  );
}
