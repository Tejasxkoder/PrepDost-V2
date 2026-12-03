"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="grid place-items-center gap-3 rounded-lg border border-border bg-surface px-6 py-16 text-center">
      <p className="text-sm font-semibold">Something went wrong</p>
      <p className="max-w-sm text-[13px] text-fg-muted">
        An unexpected error occurred while loading this page.
      </p>
      <Button variant="primary" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
