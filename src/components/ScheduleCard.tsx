import { DAY_LABEL, DAY_SHORT } from "@/lib/constants";
import type { ScheduleEntry } from "@/lib/types";
import { cn } from "@/lib/cn";
import { TimeBadge } from "./TimeBadge";

/** One timetable row: day, bus to campus, bus back home. */
export function ScheduleCard({ entry, highlight = false }: { entry: ScheduleEntry; highlight?: boolean }) {
  return (
    <li
      className={cn(
        "relative grid grid-cols-[48px_1fr_1fr] items-center gap-2 px-3 py-2",
        highlight && "bg-surface-2",
      )}
    >
      {highlight && <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-r bg-lime" aria-hidden />}
      <span className={cn("text-[13px]", highlight ? "font-medium text-ink" : "text-muted")}>
        {DAY_SHORT[entry.day_of_week]}
        <span className="sr-only"> ({DAY_LABEL[entry.day_of_week]}{highlight ? ", today" : ""})</span>
      </span>
      <TimeBadge kind="going" time={entry.going_time} />
      <TimeBadge kind="returning" time={entry.returning_time} />
    </li>
  );
}
