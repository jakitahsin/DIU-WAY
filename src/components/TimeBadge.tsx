import { formatTime } from "@/lib/constants";
import { cn } from "@/lib/cn";

type Kind = "going" | "returning";

/** The route dot: green to campus, orange back home. Used wherever a bus time appears. */
export function RouteDot({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-2 shrink-0 rounded-full",
        kind === "going" ? "bg-going" : "bg-return",
        className,
      )}
    />
  );
}

/** A bus time set like a printed timetable entry. */
export function TimeBadge({
  kind,
  time,
  className,
}: {
  kind: Kind;
  time: string | null;
  className?: string;
}) {
  const label = kind === "going" ? "To campus" : "Back home";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[13px]",
        time ? "text-ink" : "text-muted",
        className,
      )}
      title={time ? `${label} · ${formatTime(time)}` : `${label}: not set`}
    >
      <RouteDot kind={kind} className={time ? undefined : "opacity-30"} />
      <span className="sr-only">{label}: </span>
      <span className="time">{time ? formatTime(time) : "—"}</span>
    </span>
  );
}
