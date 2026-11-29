import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getAllFriends, getDepartments } from "@/lib/data";
import { getDhakaClassDay } from "@/lib/date";
import { getUser } from "@/lib/supabase/server";
import { CrewBrowser } from "./CrewBrowser";

export const metadata: Metadata = { title: "Our Travel Crew" };

export default async function FriendsPage() {
  const [{ user }, friends, departments] = await Promise.all([
    getUser(),
    getAllFriends(),
    getDepartments(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <PageHeader
        title="Our Travel Crew"
        description="Everyone who rides to DIU with us, and their week at a glance"
      >
        <p className="text-sm text-ink-soft">
          <span className="time text-ink">{friends.length}</span> registered{" "}
          {friends.length === 1 ? "member" : "members"}
        </p>
      </PageHeader>

      <CrewBrowser friends={friends} departments={departments} meId={user?.id ?? null} today={getDhakaClassDay()} />
    </div>
  );
}
