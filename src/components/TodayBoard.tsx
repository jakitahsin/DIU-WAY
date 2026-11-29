import { GOING_TIMES, RETURNING_TIMES, formatTime } from "@/lib/constants";
import type { DayRider } from "@/lib/data";
import { cn } from "@/lib/cn";
import { Avatar } from "./Avatar";
import { RouteDot } from "./TimeBadge";

type Kind = "going" | "returning";

function groupBy(riders: DayRider[], kind: Kind) {
  const slots = kind === "going" ? GOING_TIMES : RETURNING_TIMES;
  return slots.map((time) => ({
    time,
    riders: riders.filter((r) => (kind === "going" ? r.going_time : r.returning_time) === time),
  }));
}

/** One direction of the day as a timetable: each bus slot and who is on it. */
export function TodayColumn({
  kind,
  riders,
  meId,
  hideEmpty = false,
}: {
  kind: Kind;
  riders: DayRider[];
  meId?: string | null;
  hideEmpty?: boolean;
}) {
  const going = kind === "going";
  const groups = groupBy(riders, kind).filter((g) => !hideEmpty || g.riders.length > 0);
  const total = riders.filter((r) => (going ? r.going_time : r.returning_time)).length;

  return (
    <section aria-labelledby={`${kind}-title`} className="overflow-hidden rounded-2xl border border-line bg-surface">
      <header className="flex items-center justify-between gap-3 px-5 py-4">
        <div>
          <h2 id={`${kind}-title`} className="flex items-center gap-2 font-medium text-ink">
            <RouteDot kind={kind} />
            {going ? "Who's Going Today?" : "Who's Coming Back Today?"}
          </h2>
          <p className="mt-0.5 text-[13px] text-muted">{going ? "Buses to campus" : "Buses back home"}</p>
        </div>
        <span className="time text-[13px] text-muted">
          {total} {total === 1 ? "rider" : "riders"}
        </span>
      </header>

      {groups.length === 0 ? (
        <p className="border-t border-line px-5 py-4 text-sm text-muted">Nobody on these buses yet</p>
      ) : (
        <ol>
          {groups.map((g) => {
            const empty = g.riders.length === 0;
            return (
              <li key={g.time} className="grid grid-cols-[96px_1fr] gap-4 border-t border-line px-5 py-3.5">
                <div>
                  <p className={cn("time text-[15px]", empty ? "text-muted" : "text-ink")}>{formatTime(g.time)}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {empty ? "No one yet" : `${g.riders.length} ${g.riders.length === 1 ? "friend" : "friends"}`}
                  </p>
                </div>
                {!empty && (
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {g.riders.map((r) => (
                      <li key={r.id} className="flex items-center gap-2 text-sm">
                        <Avatar name={r.full_name} size="sm" me={r.id === meId} />
                        <span className="text-ink">{r.id === meId ? `${r.full_name} (you)` : r.full_name}</span>
                        <span className="text-muted">{r.department.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
