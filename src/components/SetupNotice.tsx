/** Shown instead of the app when Supabase env vars are missing. */
export function SetupNotice() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 sm:px-8">
      <div className="rounded-2xl border border-line bg-surface p-6">
        <h1 className="font-display text-2xl font-semibold tracking-[-0.02em]">Connect Supabase to start</h1>
        <p className="mt-2 text-ink-soft">
          DIU WAY needs a Supabase project for sign-in and schedules. Add these to{" "}
          <code className="time rounded bg-surface-2 px-1 py-0.5 text-sm">.env.local</code> or your Vercel
          project settings, then restart
        </p>
        <pre className="time mt-4 overflow-x-auto rounded-xl bg-surface-2 p-4 text-[13px] text-ink">
{`NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...`}
        </pre>
        <p className="mt-4 text-sm text-ink-soft">
          Then run <code className="time text-[13px]">supabase/migrations/20261123000000_init.sql</code> in the
          Supabase SQL editor. Full steps are in the README
        </p>
      </div>
    </section>
  );
}
