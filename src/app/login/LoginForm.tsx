"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, MailCheck } from "lucide-react";
import { resendConfirmation, sendMagicLink, signInWithPassword, signUpWithPassword } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Mode = "signin" | "signup" | "magic";

const TABS: { mode: Mode; label: string }[] = [
  { mode: "signin", label: "Sign in" },
  { mode: "signup", label: "Create account" },
  { mode: "magic", label: "Magic link" },
];

export function LoginForm({ next }: { next?: string }) {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const [sentKind, setSentKind] = useState<Mode>("signin");
  const [pending, start] = useTransition();
  const [resending, startResend] = useTransition();

  function resend() {
    startResend(async () => {
      const r = await resendConfirmation(email);
      if (r.ok) toast.success(r.message ?? "Sent again");
      else toast.error("Couldn't resend", { description: r.error });
    });
  }

  const needsConfirm = Boolean(error && /confirm your email/i.test(error));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const result =
        mode === "signin"
          ? await signInWithPassword(email, password, next)
          : mode === "signup"
            ? await signUpWithPassword(email, password)
            : await sendMagicLink(email, next);
      // A successful sign-in redirects on the server and never returns here.
      if (!result) return;
      if (result.ok) {
        setSentKind(mode);
        setSent(result.message ?? "Check your inbox.");
        toast.success(result.message ?? "Done");
      } else {
        setError(result.error);
      }
    });
  }

  if (sent) {
    return (
      <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
        <MailCheck className="size-5 text-muted" strokeWidth={1.5} aria-hidden />
        <h2 className="mt-3 font-medium text-ink">Check your email</h2>
        <p className="mt-1 text-sm text-ink-soft">{sent}</p>
        <p className="mt-1 text-sm text-muted">Sent to <span className="text-ink">{email}</span></p>
        <div className="mt-5 flex flex-wrap gap-2">
          {sentKind === "signup" && (
            <Button variant="secondary" onClick={resend} loading={resending}>
              Resend confirmation email
            </Button>
          )}
          <Button
            variant="ghost"
            onClick={() => {
              setSent(null);
              setMode("signin");
            }}
          >
            I&apos;ve confirmed — sign in
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
      <div role="tablist" aria-label="Sign-in method" className="grid grid-cols-3 gap-1 rounded-[10px] bg-surface-2 p-1">
        {TABS.map((t) => (
          <button
            key={t.mode}
            type="button"
            role="tab"
            aria-selected={mode === t.mode}
            onClick={() => {
              setMode(t.mode);
              setError(null);
            }}
            className={cn(
              "h-8 rounded-md text-sm transition-colors duration-150",
              mode === t.mode ? "bg-surface font-medium text-ink shadow-sm" : "text-ink-soft hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-ink-soft">
          Email
        </label>
        <div className="relative">
                    <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@diu.edu.bd"
            className="h-11 w-full rounded-[10px] border border-line-strong bg-surface px-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-brand"
          />
        </div>
      </div>

      {mode !== "magic" && (
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm text-ink-soft">
            Password
          </label>
          <div className="relative">
                        <input
              id="password"
              type={show ? "text" : "password"}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              required
              minLength={mode === "signup" ? 8 : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === "signup" ? "At least 8 characters" : ""}
              className="h-11 w-full rounded-[10px] border border-line-strong bg-surface pl-3 pr-11 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-brand"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff className="size-4" strokeWidth={1.5} /> : <Eye className="size-4" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      )}

      {mode === "magic" && (
        <p className="text-sm text-ink-soft">No password needed. We email you a link that signs you in</p>
      )}

      {error && (
        <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">
          {error}
          {needsConfirm && (
            <button type="button" onClick={resend} disabled={resending} className="mt-1 block font-medium underline underline-offset-2">
              {resending ? "Sending" : "Resend confirmation email"}
            </button>
          )}
        </p>
      )}

      <Button type="submit" size="lg" loading={pending} className="w-full">
        {mode === "signin" ? "Sign in" : mode === "signup" ? "Create my account" : "Send magic link"}
      </Button>
    </form>
  );
}
