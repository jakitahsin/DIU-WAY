import Link from "next/link";
import { GOING_TIMES, RETURNING_TIMES, formatTime } from "@/lib/constants";
import { RouteDot } from "./TimeBadge";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pb-20 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-ink-soft">
            Together on the Way. A commute board for the friends who ride to Daffodil Smart City
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium text-ink">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="text-ink-soft transition-colors hover:text-ink" href="/today">Today&apos;s schedule</Link></li>
            <li><Link className="text-ink-soft transition-colors hover:text-ink" href="/friends">Our travel crew</Link></li>
            <li><Link className="text-ink-soft transition-colors hover:text-ink" href="/find">Find friends</Link></li>
            <li><Link className="text-ink-soft transition-colors hover:text-ink" href="/my-schedule">My schedule</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium text-ink">Bus timetable</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex flex-col gap-1">
              <dt className="flex items-center gap-2 text-ink-soft"><RouteDot kind="going" /> To campus</dt>
              <dd className="time text-[13px] text-ink">{GOING_TIMES.map(formatTime).join(" · ")}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="flex items-center gap-2 text-ink-soft"><RouteDot kind="returning" /> Back home</dt>
              <dd className="time text-[13px] text-ink">{RETURNING_TIMES.map(formatTime).join(" · ")}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-muted">Classes Saturday to Thursday, Dhaka time</p>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted sm:px-8">
          © {new Date().getFullYear()} DIU WAY · An independent student project, not an official Daffodil
          International University service · Campus photos © Daffodil International University
        </p>
      </div>
    </footer>
  );
}
