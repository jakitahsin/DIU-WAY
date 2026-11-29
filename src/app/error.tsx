"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-8">
      <EmptyState
        icon={AlertTriangle}
        title="This page did not load"
        description="Check your connection and try again. If it keeps happening, the database may need attention"
        action={
          <Button onClick={reset}>
            <RotateCcw className="size-4" strokeWidth={1.5} aria-hidden /> Try again
          </Button>
        }
      />
    </div>
  );
}
