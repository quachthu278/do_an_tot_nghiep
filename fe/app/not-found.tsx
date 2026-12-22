import { NotFoundState } from "@/components/ui/status-states";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-gutter-md py-section sm:px-gutter-xl">
      <NotFoundState />
    </main>
  );
}
