"use client";

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  label: string; // what the chips filter, for screen readers
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
};

// Row of toggle chips used to filter a list (one active at a time).
export function FilterChips<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className="min-h-9 rounded-control border-2 border-brown px-3 text-[13px] font-semibold whitespace-nowrap text-brown aria-pressed:bg-brown aria-pressed:text-white"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
