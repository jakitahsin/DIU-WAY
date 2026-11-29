import type { Department } from "@/lib/types";
import { cn } from "@/lib/cn";

export function DepartmentBadge({
  department,
  className,
}: {
  department: Pick<Department, "name" | "long_name">;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-md bg-surface-2 px-1.5 py-0.5 text-xs font-medium text-ink-soft",
        className,
      )}
      title={department.long_name ?? department.name}
    >
      <span className="truncate">{department.name}</span>
    </span>
  );
}
