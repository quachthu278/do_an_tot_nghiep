"use client";

import { useEffect } from "react";
import { ConnectionErrorState } from "@/components/ui/status-states";

export default function PortalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-full w-full max-w-3xl items-center px-gutter-md py-section sm:px-gutter-xl">
      <ConnectionErrorState onRetry={retry} />
    </div>
  );
}
