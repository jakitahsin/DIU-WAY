import type { Metadata } from "next";
import { CalendarPlus } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { TodayColumn } from "@/components/TodayBoard";
import { ButtonLink } from "@/components/ui/Button";
import { DAY_LABEL } from "@/lib/constants";
import { getRidersForDay } from "@/lib/data";
import { DAY_AFTER_FRIDAY, getDhakaClassDay, getDhakaDateLabel } from "@/lib/date";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Today's Schedule" };

export default async function TodayPage() {
  const today = getDhakaClassDay();
  const isFriday = !today;
  const day = today ?? DAY_AFTER_FRIDAY;

  const [{ user }, riders] = await Promise.all([getUser(), getRidersForDay(day)]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <PageHeader
        eyebrow={`${getDhakaDateLabel()} · Dhaka`}
        title={isFriday ? "Friday, no classes" : `${DAY_LABEL[day]}'s buses`}
        description={
          isFriday
            ? "Campus is off today. Here is tomorrow's plan, Saturday, so you can sort out your ride"
            : "Everyone with class today, grouped by the bus they are taking"
        }
      >
        <ButtonLink href="/my-schedule" variant="secondary">
          <CalendarPlus className="size-4" strokeWidth={1.5} aria-hidden /> Update my times
        </ButtonLink>
      </PageHeader>

      {riders.length === 0 ? (
        <EmptyState
          title={`No one has class on ${DAY_LABEL[day]} yet`}
          description="When friends add this day to their week, they show up here under their bus time"
          action={<ButtonLink href="/my-schedule">Add My Schedule</ButtonLink>}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <TodayColumn kind="going" riders={riders} meId={user?.id} />
          <TodayColumn kind="returning" riders={riders} meId={user?.id} />
        </div>
      )}
    </div>
  );
}
