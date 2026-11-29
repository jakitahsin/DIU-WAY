import { cn, initials } from "@/lib/cn";

export function Avatar({
  name,
  size = "md",
  me = false,
  className,
}: {
  name: string;
  size?: "sm" | "md";
  me?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-medium",
        me ? "bg-lime text-navy" : "bg-surface-2 text-ink-soft",
        size === "sm" ? "size-6 text-[11px]" : "size-10 text-sm",
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
