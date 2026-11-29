import type { Metadata } from "next";
import Image from "next/image";
import { Logo } from "@/components/Logo";
import { CAMPUS_IMAGES } from "@/lib/constants";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : undefined;
  const linkError = sp.error === "link";

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-8 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-12">
      <div className="relative hidden min-h-[560px] overflow-hidden rounded-[20px] lg:block">
        <Image
          src={CAMPUS_IMAGES.students}
          alt="Friends walking together across the DIU campus"
          fill
          sizes="600px"
          className="object-cover object-[55%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a2b]/90 via-[#0b1a2b]/30 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 p-8">
          <Logo light />
          <p className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-white">
            Your Campus. Your Friends. Your Ride.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm">
        <h1 className="font-display text-[32px] font-semibold tracking-[-0.02em]">Sign in to DIU WAY</h1>
        <p className="mt-1 text-ink-soft">See who is on your bus and share your week with the crew</p>
        {linkError && (
          <p className="mt-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">
            That link couldn&apos;t sign you in here (it may be used already, expired, or opened in a
            different browser). If it was a confirmation email, your email is most likely confirmed
            now — just sign in with your password below.
          </p>
        )}
        <LoginForm next={next} />
      </div>
    </div>
  );
}
