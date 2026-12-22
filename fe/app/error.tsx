"use client";

import { useEffect } from "react";
import { ConnectionErrorState } from "@/components/ui/status-states";

export default function ErrorPage({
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
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-3xl items-center px-gutter-md py-section sm:px-gutter-xl">
      <ConnectionErrorState onRetry={retry} />
    </main>
  );
}
