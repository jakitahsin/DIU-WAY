import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ScheduleEditor } from "@/components/schedule/ScheduleEditor";
import { getDepartments, getMyFriendProfile } from "@/lib/data";
import { getDhakaClassDay } from "@/lib/date";
import { getUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "My Schedule" };

export default async function MySchedulePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { user } = await getUser();
  if (!user) redirect("/login?next=/my-schedule");

  const [sp, profile, departments] = await Promise.all([
    searchParams,
    getMyFriendProfile(user.id),
    getDepartments(),
  ]);
  const welcome = sp.welcome === "1" && !profile;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <PageHeader
        title={profile ? "My Schedule" : "Add My Schedule"}
        description="Pick your class days and the buses you take. Your friends see the changes right away"
      />

      {welcome && (
        <div className="mb-4 rounded-2xl border border-line bg-surface p-5">
          <p className="font-medium text-ink">You are signed in. One step left</p>
          <p className="mt-1 text-sm text-ink-soft">
            Add your name, department and bus times so the crew knows when to expect you
          </p>
        </div>
      )}

      <ScheduleEditor profile={profile} departments={departments} today={getDhakaClassDay()} />
    </div>
  );
}
