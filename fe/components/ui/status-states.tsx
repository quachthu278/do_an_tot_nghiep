import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import messages from "@/messages/vi.json";

type StateAction =
  | Readonly<{ type: "link"; label: string; href: string }>
  | Readonly<{ type: "button"; label: string; onClick: () => void }>;

type EmptyStateProps = Readonly<{
  title?: string;
  description?: string;
  action: StateAction;
  secondaryAction?: StateAction;
}>;

function StateActionLink({
  action,
  secondary = false,
}: Readonly<{
  action: StateAction;
  secondary?: boolean;
}>) {
  const className = secondary
    ? "inline-flex min-h-10 items-center justify-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-2.5 font-label text-label-lg text-on-surface motion-state-change hover:bg-surface-container"
    : "inline-flex min-h-10 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container";

  if (action.type === "link") {
    return (
      <Link href={action.href} className={className}>
        {action.label}
      </Link>
    );
  }

  return (
    <button type="button" onClick={action.onClick} className={className}>
      {action.label}
    </button>
  );
}

export function LoadingState() {
  return (
    <div
      role="status"
      aria-label={messages.states.loadingLabel}
      aria-busy="true"
      className="grid grid-cols-1 gap-gutter-md p-gutter-md sm:px-gutter-xl md:grid-cols-2 md:py-gutter-xl"
    >
      <span className="sr-only">{messages.states.loadingLabel}</span>
      <article
        aria-label={messages.states.loadingFeedLabel}
        className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md md:gap-gutter-md md:p-gutter-lg"
      >
        <div aria-hidden="true" className="flex animate-pulse items-center gap-gutter-sm">
          <span className="h-9 w-9 shrink-0 rounded-full bg-surface-container-high md:h-10 md:w-10" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:gap-2">
            <span className="h-3.5 w-32 max-w-full rounded-sm bg-surface-container-high md:w-36" />
            <span className="h-3 w-20 max-w-full rounded-sm bg-surface-container md:w-24" />
          </div>
        </div>
        <span aria-hidden="true" className="h-16 w-full animate-pulse rounded-md bg-surface-container md:hidden" />
        <div aria-hidden="true" className="hidden flex-col gap-2 animate-pulse md:flex">
          <span className="h-4 w-full rounded-sm bg-surface-container-high" />
          <span className="h-4 w-4/5 rounded-sm bg-surface-container" />
          <span className="mt-1 h-28 w-full rounded-md bg-surface-container" />
        </div>
      </article>

      <article
        aria-label={messages.states.loadingResourcesLabel}
        className="hidden flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg md:flex"
      >
        <div aria-hidden="true" className="flex animate-pulse gap-gutter-md">
          <span className="h-20 w-20 shrink-0 rounded-md bg-surface-container-high" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="h-4 w-3/4 rounded-sm bg-surface-container-high" />
            <span className="h-3.5 w-1/2 rounded-sm bg-surface-container" />
            <span className="mt-1 h-5 w-24 rounded-full bg-surface-container-high" />
          </div>
        </div>
        <div aria-hidden="true" className="flex animate-pulse items-center justify-between border-t border-outline-variant pt-gutter-sm">
          <span className="h-3.5 w-28 rounded-sm bg-surface-container" />
          <span className="h-9 w-24 rounded-md bg-surface-container-high" />
        </div>
      </article>
    </div>
  );
}

export function EmptyState({
  title = messages.states.emptyTitle,
  description = messages.states.emptyDescription,
  action,
  secondaryAction,
}: EmptyStateProps) {
  return (
    <section
      aria-label={messages.states.emptyLabel}
      className="flex flex-col items-center gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md text-center md:p-gutter-xl"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-primary">
        <Icon name="search-off" className="h-6 w-6" />
      </span>
      <div className="flex max-w-md flex-col gap-1">
        <h2 className="font-headline text-title-md">{title}</h2>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {description}
        </p>
      </div>
      <div className="flex w-full flex-col justify-center gap-gutter-sm sm:w-auto sm:flex-row">
        <StateActionLink action={action} />
        {secondaryAction ? (
          <StateActionLink action={secondaryAction} secondary />
        ) : null}
      </div>
    </section>
  );
}

export function ConnectionErrorState({
  onRetry,
}: Readonly<{
  onRetry: () => void;
}>) {
  return (
    <section
      role="alert"
      className="flex flex-col gap-gutter-md rounded-lg border border-error bg-surface-container-lowest p-gutter-md sm:p-gutter-lg"
    >
      <div className="flex items-start gap-gutter-sm">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-error-container text-on-error-container">
          <Icon name="cloud-off" className="h-[22px] w-[22px]" />
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-headline text-title-md">
            {messages.error.title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {messages.error.description}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex min-h-10 items-center justify-center gap-gutter-sm rounded-full bg-error px-gutter-lg py-2.5 font-label text-label-lg text-on-error motion-state-change hover:bg-error/90 sm:w-fit"
      >
        <Icon name="refresh" className="h-[18px] w-[18px]" />
        {messages.error.action}
      </button>
    </section>
  );
}

export function NotFoundState() {
  return (
    <section className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md sm:p-gutter-lg">
      <div className="flex items-start gap-gutter-sm">
        <span className="shrink-0 rounded-md bg-surface-container px-2.5 py-1.5 font-mono text-mono-sm text-primary">
          {messages.notFound.code}
        </span>
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-title-md">
            {messages.notFound.title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {messages.notFound.description}
          </p>
        </div>
      </div>
      <Link
        href="/portal"
        className="inline-flex min-h-10 w-fit items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
      >
        <Icon name="home" className="h-4 w-4" />
        {messages.notFound.action}
      </Link>
    </section>
  );
}
