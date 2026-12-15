import { Button } from "@heroui/react";

export function StatusFilter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Record<string, string>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {Object.entries(options).map(([id, optionLabel]) => (
        <Button
          key={id}
          size="sm"
          variant={value === id ? "primary" : "outline"}
          aria-pressed={value === id}
          onPress={() => onChange(id)}
        >
          {optionLabel}
        </Button>
      ))}
    </div>
  );
}
