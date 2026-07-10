import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export function Dropdown({
  label,
  options,
  value,
  onChange,
  placeholderMuted = false,
  dark = false,
}: {
  label: string;
  options: string[];
  value?: string;
  onChange: (v: string) => void;
  placeholderMuted?: boolean;
  dark?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const display = value ?? label;
  const filtered = options.filter((o) => o.toLowerCase().includes(filter.toLowerCase()));
  return (
    <div ref={ref} className="relative h-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full h-full min-h-[44px] flex items-center justify-between gap-2 px-4 md:px-5 tap-scale leading-none"
      >
        <span
          className={`font-semibold ${
            dark
              ? value || !placeholderMuted
                ? "text-white"
                : "text-white/80"
              : value || !placeholderMuted
              ? "text-navy"
              : "text-gray-500"
          }`}
        >
          {display}
        </span>
        <ChevronDown
          className={`h-4 w-4 ${
            dark ? "text-white/80" : "text-gray-500"
          } transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-2 min-w-[200px] bg-white rounded-md shadow-2xl border border-border overflow-hidden z-50 animate-slide-down">
          <div className="p-2 border-b border-border">
            <input
              autoFocus
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm text-navy outline-none border border-border rounded"
            />
          </div>
          {filtered.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onChange(opt);
                setFilter("");
                setOpen(false);
              }}
              className={`w-full text-left px-5 py-3 text-sm font-medium transition-colors ${
                value === opt ? "bg-teal text-white" : "text-navy hover:bg-teal hover:text-white"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
