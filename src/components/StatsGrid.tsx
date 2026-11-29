import { formatTime } from "@/lib/constants";
import type { CommuteStats } from "@/lib/types";

/** Four figures in one strip, separated by hairlines. */
export function StatsGrid({ stats, isFriday }: { stats: CommuteStats | null; isFriday: boolean }) {
  const items = [
    { label: "Friends registered", value: stats ? String(stats.total_friends) : "—", hint: "in the crew" },
    {
      label: "Going today",
      value: stats ? String(stats.going_today) : "—",
      hint: isFriday ? "Friday, no classes" : "riding to campus",
    },
    {
      label: "Returning today",
      value: stats ? String(stats.returning_today) : "—",
      hint: isFriday ? "Friday, no classes" : "riding back home",
    },
    {
      label: "Most taken bus",
      value: stats?.popular_going ? formatTime(stats.popular_going) : "—",
      hint: stats?.popular_going
        ? `${stats.popular_going_count} ${stats.popular_going_count === 1 ? "friend" : "friends"} to campus`
        : "no rides posted yet",
    },
  ];

  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-4">
      {items.map((s, i) => (
        <div
          key={s.label}
          className={[
            "px-5 py-5 sm:px-6",
            i % 2 === 1 ? "border-l border-line" : "",
            i >= 2 ? "border-t border-line lg:border-t-0" : "",
            i === 2 ? "lg:border-l" : "",
          ].join(" ")}
        >
          <dt className="text-[13px] text-ink-soft">{s.label}</dt>
          <dd className="mt-2 font-display text-[30px] font-medium leading-none tabular-nums text-ink">{s.value}</dd>
          <dd className="mt-2 text-[13px] text-muted">{s.hint}</dd>
        </div>
      ))}
    </dl>
  );
}
