import { Search } from "lucide-react";
import type { FormEvent } from "react";
import { Select } from "@/components/select";

const controlClassName =
  "h-10 rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

export function SearchFilter({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onChange(String(form.get("search")).trim());
  };

  return (
    <form key={value} role="search" onSubmit={onSubmit} className="flex gap-2">
      <input
        name="search"
        type="search"
        aria-label={label}
        placeholder={label}
        maxLength={100}
        defaultValue={value}
        className={`${controlClassName} w-64 max-w-full`}
      />
      <button
        type="submit"
        aria-label="Search"
        className={`${controlClassName} hover:bg-surface-secondary`}
      >
        <Search className="size-4" />
      </button>
    </form>
  );
}

export function SelectFilter({
  label,
  allLabel,
  value,
  options,
  onChange,
}: {
  label: string;
  allLabel: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
}) {
  return (
    <Select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={controlClassName}
    >
      <option value="">{allLabel}</option>
      {Object.entries(options).map(([id, optionLabel]) => (
        <option key={id} value={id}>
          {optionLabel}
        </option>
      ))}
    </Select>
  );
}
