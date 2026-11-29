import Link from "next/link";
import { GOING_TIMES, RETURNING_TIMES, formatTime } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { Avatar } from "./Avatar";
import { RouteDot } from "./TimeBadge";

export type BoardSlot = { time: string; count: number; names?: string[] };
export type BoardData = { going: BoardSlot[]; returning: BoardSlot[] };

/** Fill every fixed bus slot, even the empty ones, like a printed timetable. */
export function toBoard(
  counts: { kind: "going" | "returning"; time: string; count: number; names?: string[] }[],
): BoardData {
  const pick = (kind: "going" | "returning", times: readonly string[]) =>
    times.map((time) => {
      const hit = counts.find((c) => c.kind === kind && c.time === time);
      return { time, count: hit?.count ?? 0, names: hit?.names };
    });
  return { going: pick("going", GOING_TIMES), returning: pick("returning", RETURNING_TIMES) };
}

function Rows({ kind, slots, meName }: { kind: "going" | "returning"; slots: BoardSlot[]; meName?: string | null }) {
  return (
    <ul>
      {slots.map((s) => (
        <li
          key={s.time}
          className={cn(
            "grid grid-cols-[88px_1fr_auto] items-center gap-3 border-t border-line px-5 py-2.5",
            s.count === 0 && "text-muted",
          )}
        >
          <span className={cn("time text-[15px]", s.count ? "text-ink" : "text-muted")}>{formatTime(s.time)}</span>
          <span className="flex min-w-0 items-center">
            {s.names && s.names.length > 0 ? (
              <span className="flex -space-x-1.5">
                {s.names.slice(0, 5).map((n) => (
                  <Avatar key={n} name={n} size="sm" me={n === meName} className="ring-2 ring-surface" />
                ))}
              </span>
            ) : null}
          </span>
          <span className="flex items-center gap-2 text-[13px]">
            <RouteDot kind={kind} className={s.count ? undefined : "opacity-30"} />
            <span className={cn("time", s.count ? "text-ink" : "text-muted")}>
              {s.count ? `${s.count} ${s.count === 1 ? "friend" : "friends"}` : "—"}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function DeparturesBoard({
  dayLabel,
  note,
  board,
  meName,
  signedIn,
  className,
}: {
  dayLabel: string;
  note?: string;
  board: BoardData | null;
  meName?: string | null;
  signedIn: boolean;
  className?: string;
}) {
  return (
    <section
      aria-label={`Departures for ${dayLabel}`}
      className={cn("overflow-hidden rounded-2xl border border-line bg-surface text-ink shadow-float", className)}
    >
      <header className="flex items-baseline justify-between gap-3 px-5 pb-3 pt-4">
        <div>
          <h2 className="text-[15px] font-medium">Today&apos;s departures</h2>
          <p className="text-[13px] text-muted">{note ?? dayLabel}</p>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <span className="size-1.5 rounded-full bg-going" aria-hidden /> Live
        </span>
      </header>

      {board ? (
        <div className="grid sm:grid-cols-2 sm:divide-x sm:divide-line">
          <div>
            <p className="flex items-center gap-2 border-t border-line bg-surface-2/60 px-5 py-2 text-xs font-medium text-ink-soft">
              <RouteDot kind="going" /> To campus
            </p>
            <Rows kind="going" slots={board.going} meName={meName} />
          </div>
          <div>
            <p className="flex items-center gap-2 border-t border-line bg-surface-2/60 px-5 py-2 text-xs font-medium text-ink-soft">
              <RouteDot kind="returning" /> Back home
            </p>
            <Rows kind="returning" slots={board.returning} meName={meName} />
          </div>
        </div>
      ) : (
        <p className="border-t border-line px-5 py-6 text-sm text-muted">
          {signedIn ? "Today's riders could not load" : "Sign in to see today's riders"}
        </p>
      )}

      <footer className="flex items-center justify-between gap-3 border-t border-line px-5 py-3 text-[13px]">
        {signedIn ? (
          <Link href="/today" className="font-medium text-brand transition-colors hover:text-brand-strong">
            Open the full board
          </Link>
        ) : (
          <span className="text-muted">
            <Link href="/login" className="font-medium text-brand hover:text-brand-strong">
              Sign in
            </Link>{" "}
            to see who is on each bus
          </span>
        )}
      </footer>
    </section>
  );
}
