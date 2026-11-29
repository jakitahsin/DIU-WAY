import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-surface-2", className)} aria-hidden />;
}

export function FriendCardSkeleton() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-4/5" />
      </div>
    </div>
  );
}

/** Grid of card placeholders while data loads. */
export function LoadingSkeleton({ count = 6, withHeader = true }: { count?: number; withHeader?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8" role="status" aria-label="Loading">
      {withHeader && (
        <div className="mb-8 space-y-3">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }, (_, i) => (
          <FriendCardSkeleton key={i} />
        ))}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
