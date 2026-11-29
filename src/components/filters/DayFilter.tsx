"use client";

import { DAYS, DAY_LABEL, DAY_SHORT, type Day } from "@/lib/constants";
import { cn } from "@/lib/cn";

/** Multi-select day buttons (Saturday to Thursday). */
export function DayFilter({
  value,
  onChange,
  today,
}: {
  value: Day[];
  onChange: (days: Day[]) => void;
  today?: Day | null;
}) {
  function toggle(day: Day) {
    onChange(value.includes(day) ? value.filter((d) => d !== day) : DAYS.filter((d) => d === day || value.includes(d)));
  }

  return (
    <fieldset>
      <legend className="mb-2 text-[13px] text-ink-soft">Day</legend>
      <div className="grid grid-cols-6 gap-1">
        {DAYS.map((d) => {
          const on = value.includes(d);
          return (
            <button
              key={d}
              type="button"
              aria-pressed={on}
              aria-label={`${DAY_LABEL[d]}${d === today ? " (today)" : ""}`}
              onClick={() => toggle(d)}
              className={cn(
                "relative h-9 rounded-lg border text-[13px] transition-colors duration-150",
                on
                  ? "border-ink bg-ink font-medium text-bg"
                  : "border-line-strong bg-surface text-ink-soft hover:text-ink",
              )}
            >
              {DAY_SHORT[d]}
              {d === today && (
                <span className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-lime" aria-hidden />
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
