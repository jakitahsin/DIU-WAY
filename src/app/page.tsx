import Image from "next/image";
import { ArrowRight, CalendarCheck2, Search, UsersRound } from "lucide-react";
import { toBoard } from "@/components/DeparturesBoard";
import { HeroSection } from "@/components/HeroSection";
import { StatsGrid } from "@/components/StatsGrid";
import { TodayColumn } from "@/components/TodayBoard";
import { ButtonLink } from "@/components/ui/Button";
import { CAMPUS_IMAGES, DAY_LABEL } from "@/lib/constants";
import {
  getCommuteStats,
  getDaySlotCounts,
  getRidersForDay,
  slotCountsFromRiders,
  type DayRider,
} from "@/lib/data";
import { DAY_AFTER_FRIDAY, getDhakaClassDay, getDhakaDateLabel } from "@/lib/date";
import { getUser } from "@/lib/supabase/server";

export default async function HomePage() {
  const today = getDhakaClassDay();
  const boardDay = today ?? DAY_AFTER_FRIDAY;
  const [stats, { supabase, user }] = await Promise.all([getCommuteStats(today), getUser()]);

  let riders: DayRider[] = [];
  let meName: string | null = null;
  let counts = null;
  if (user) {
    const [r, me] = await Promise.all([
      getRidersForDay(boardDay).catch(() => [] as DayRider[]),
      supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    ]);
    riders = r;
    meName = (me.data?.full_name as string | undefined) ?? null;
    counts = slotCountsFromRiders(riders);
  } else {
    counts = await getDaySlotCounts(boardDay);
  }

  const steps = [
    {
      icon: CalendarCheck2,
      title: "Add your week",
      body: "Switch on your class days from Saturday to Thursday and pick the bus you take each way",
    },
    {
      icon: Search,
      title: "Find your people",
      body: "Filter by day, department or bus time to see exactly who is on your ride",
    },
    {
      icon: UsersRound,
      title: "Ride together",
      body: "Check today's board in the morning and meet the others at the stop",
    },
  ];

  return (
    <>
      <HeroSection
        dayLabel={`${getDhakaDateLabel()} · Dhaka`}
        boardNote={today ? undefined : "Friday, no classes · showing Saturday"}
        board={counts ? toBoard(counts) : null}
        meName={meName}
        signedIn={Boolean(user)}
      />

      <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-8" aria-label="Today in numbers">
        <StatsGrid stats={stats} isFriday={!today} />
      </section>

      {/* How it works */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-8" aria-labelledby="how-title">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm text-brand">How it works</p>
            <h2 id="how-title" className="mt-2 font-display text-4xl font-semibold tracking-[-0.02em] sm:text-[44px] sm:leading-[1.08]">
              Different classes, same bus
            </h2>
            <p className="mt-4 max-w-md text-ink-soft">
              One of you has a 7 AM lab, another a noon lecture, someone stays till 6. DIU WAY puts
              everyone&apos;s bus times in one place.
            </p>
            <ol className="mt-8 divide-y divide-line border-y border-line">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[32px_1fr] gap-3 py-5">
                  <s.icon className="mt-0.5 size-[18px] text-muted" strokeWidth={1.5} aria-hidden />
                  <div>
                    <h3 className="font-medium text-ink">
                      <span className="time mr-2 text-[13px] text-muted">0{i + 1}</span>
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-square">
            <Image
              src={CAMPUS_IMAGES.students}
              alt="DIU students walking together on the green campus"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-[55%_center]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-16 text-sm text-white/90">
              Your Campus. Your Friends. Your Ride.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Today preview */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-8" aria-labelledby="today-preview">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm text-brand">{DAY_LABEL[boardDay]} in Dhaka</p>
            <h2 id="today-preview" className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em]">
              Who is on which bus
            </h2>
          </div>
          <ButtonLink href="/today" variant="secondary">
            Full today board <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
          </ButtonLink>
        </div>

        {!user ? (
          <div className="rounded-2xl border border-line bg-surface p-8">
            <h3 className="font-medium">Names are for crew members only</h3>
            <p className="mt-1 max-w-md text-sm text-ink-soft">
              Sign in with your email to see who is taking each bus and to add your own week
            </p>
            <ButtonLink href="/login" className="mt-5">
              Sign in
            </ButtonLink>
          </div>
        ) : riders.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface p-8">
            <h3 className="font-medium">Nobody has posted {DAY_LABEL[boardDay]} yet</h3>
            <p className="mt-1 text-sm text-ink-soft">Add your times so friends know which bus you take</p>
            <ButtonLink href="/my-schedule" className="mt-5">
              Add My Schedule
            </ButtonLink>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            <TodayColumn kind="going" riders={riders} meId={user.id} hideEmpty />
            <TodayColumn kind="returning" riders={riders} meId={user.id} hideEmpty />
          </div>
        )}
      </section>

      {/* Campus band */}
      <section className="mx-auto mt-24 max-w-7xl px-3 sm:px-4" aria-label="DIU campus">
        <div className="relative overflow-hidden rounded-[20px]">
          <Image
            src={CAMPUS_IMAGES.aerial}
            alt="Aerial view of Daffodil International University's green permanent campus"
            width={2048}
            height={618}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="h-72 w-full object-cover sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1a2b]/85 via-[#0b1a2b]/45 to-transparent" aria-hidden />
          <div className="absolute inset-0 flex flex-col justify-center gap-6 p-8 sm:p-14">
            <h2 className="max-w-md font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[40px]">
              One campus, one crew, every ride
            </h2>
            <div>
              <ButtonLink href="/my-schedule" size="lg" className="bg-white text-navy hover:bg-white/90 dark:bg-white dark:text-navy">
                Add My Schedule
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
