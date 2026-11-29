import type { Day } from "@/lib/constants";
import type { Friend } from "@/lib/types";
import { Avatar } from "./Avatar";
import { DepartmentBadge } from "./DepartmentBadge";
import { ScheduleCard } from "./ScheduleCard";

type Props = {
  friend: Friend;
  today?: Day | null;
  isMe?: boolean;
  /** When set, the card notes these are only the matching days. */
  matchNote?: string;
};

export function FriendCard({ friend, today, isMe = false, matchNote }: Props) {
  const longName =
    friend.department.long_name && friend.department.long_name !== friend.department.name
      ? friend.department.long_name
      : null;
  const days = friend.schedules.length;

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-surface shadow-sm transition-colors duration-150 hover:border-line-strong">
      <header className="flex items-start gap-3 p-4 pb-3">
        <Avatar name={friend.full_name} me={isMe} />
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-2 text-[15px] font-medium leading-5 text-ink">
            <span className="truncate">{friend.full_name}</span>
            {isMe && <span className="text-xs font-normal text-muted">You</span>}
          </h3>
          <div className="mt-1 flex min-w-0 items-center gap-2">
            <DepartmentBadge department={friend.department} />
            {longName && <span className="truncate text-xs text-muted">{longName}</span>}
          </div>
        </div>
        <span className="time shrink-0 pt-0.5 text-xs text-muted">
          {days} {days === 1 ? "day" : "days"}
        </span>
      </header>

      {days > 0 ? (
        <>
          <div className="grid grid-cols-[48px_1fr_1fr] gap-2 border-t border-line px-3 pb-1 pt-2 text-xs text-muted">
            <span>Day</span>
            <span>To campus</span>
            <span>Back home</span>
          </div>
          <ul className="pb-2">
            {friend.schedules.map((s) => (
              <ScheduleCard key={s.day_of_week} entry={s} highlight={s.day_of_week === today} />
            ))}
          </ul>
        </>
      ) : (
        <p className="border-t border-line px-4 py-3 text-sm text-muted">No class days added yet</p>
      )}

      {matchNote && <p className="border-t border-line px-4 py-2.5 text-xs text-muted">{matchNote}</p>}
    </article>
  );
}
