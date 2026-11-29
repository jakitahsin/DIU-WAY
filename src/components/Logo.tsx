import Link from "next/link";
import { cn } from "@/lib/cn";

/** DIU WAY mark: a route bending toward campus, ending at a lime stop. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-7", className)} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#10243A" />
      <path d="M9 31c6-1 8-5 10-10s5-9 12-10" fill="none" stroke="#147D50" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M9 31c6-1 8-5 10-10s5-9 12-10"
        fill="none"
        stroke="#F7F9F6"
        strokeWidth="1.4"
        strokeDasharray="2.6 3"
        strokeLinecap="round"
      />
      <circle cx="31" cy="11" r="4.2" fill="#C9F56A" />
      <circle cx="9" cy="31" r="2.6" fill="#C9F56A" />
    </svg>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label="DIU WAY home">
      <LogoMark />
      <span className={cn("font-display text-[17px] font-semibold tracking-tight", light ? "text-white" : "text-ink")}>
        DIU WAY
      </span>
    </Link>
  );
}
