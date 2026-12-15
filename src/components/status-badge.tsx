import { cn } from "@heroui/react";

const TONES = {
  positive: "bg-success-soft text-success-soft-foreground",
  negative: "bg-danger-soft text-danger-soft-foreground",
  attention: "bg-warning-soft text-warning-soft-foreground",
  neutral: "bg-surface-secondary text-foreground",
};

export function StatusBadge({
  tone,
  children,
}: {
  tone: keyof typeof TONES;
  children: string;
}) {
  return (
    <span
      className={cn(
        "inline-block rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        TONES[tone],
      )}
    >
      {children}
    </span>
  );
}
