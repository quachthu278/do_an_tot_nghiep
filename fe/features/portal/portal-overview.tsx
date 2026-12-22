import messages from "@/messages/vi.json";
import { Icon } from "@/components/ui/icon";
import { getContentIcon } from "@/lib/portal-navigation";

export function PortalOverview() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-section px-gutter-md py-section sm:px-gutter-xl">
      <section id="overview" aria-labelledby="portal-overview-title">
        <p className="mb-gutter-sm inline-flex rounded-full bg-secondary-container px-gutter-md py-gutter-xs font-label text-label-md text-on-secondary-container">
          {messages.portal.overviewEyebrow}
        </p>
        <h1
          id="portal-overview-title"
          className="font-headline text-headline-lg text-on-surface"
        >
          {messages.portal.overviewTitle}
        </h1>
        <p className="mt-gutter-sm max-w-3xl font-body text-body-lg text-on-surface-variant">
          {messages.portal.overviewDescription}
        </p>
      </section>

      <section
        aria-labelledby="portal-modules-title"
        className="flex flex-col gap-gutter-md"
      >
        <div>
          <h2
            id="portal-modules-title"
            className="font-headline text-headline-md text-on-surface"
          >
            {messages.portal.modulesTitle}
          </h2>
          <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
            {messages.portal.modulesDescription}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2">
          {messages.home.pillars.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="flex min-h-40 flex-col items-start gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md sm:p-gutter-lg"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-secondary-container text-on-secondary-container">
                <Icon
                  name={getContentIcon(pillar.id)}
                  className="h-5 w-5"
                />
              </span>
              <div>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {pillar.title}
                </h3>
                <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
