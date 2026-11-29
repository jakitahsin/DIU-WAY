"use client";

import { GOING_TIMES, RETURNING_TIMES, formatTime } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { RouteDot } from "../TimeBadge";

/** Single-select bus times; press the active one again to clear it. */
export function TimeFilter({
  kind,
  value,
  onChange,
}: {
  kind: "going" | "returning";
  value: string;
  onChange: (value: string) => void;
}) {
  const going = kind === "going";
  const times = going ? GOING_TIMES : RETURNING_TIMES;

  return (
    <fieldset>
      <legend className="mb-2 flex items-center gap-2 text-[13px] text-ink-soft">
        <RouteDot kind={kind} />
        {going ? "Going time" : "Returning time"}
      </legend>
      <div className="flex flex-wrap gap-1">
        {times.map((t) => {
          const on = value === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? "" : t)}
              className={cn(
                "time h-9 rounded-lg border px-2.5 text-[13px] transition-colors duration-150",
                on
                  ? "border-ink bg-ink text-bg"
                  : "border-line-strong bg-surface text-ink-soft hover:text-ink",
              )}
            >
              {formatTime(t)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
