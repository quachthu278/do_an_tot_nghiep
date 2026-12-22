import Image from "next/image";
import Link from "next/link";
import messages from "@/messages/vi.json";
import { Icon } from "@/components/ui/icon";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteHeader } from "@/components/shell/site-header";
import { getContentIcon } from "@/lib/portal-navigation";

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col gap-gutter-lg px-gutter-md py-gutter-lg sm:px-gutter-xl lg:gap-section lg:py-section">
        <section
          aria-labelledby="home-title"
          className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
        >
          <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <span className="inline-flex items-center gap-1 self-start rounded-full bg-secondary-container px-2.5 py-0.5 font-label text-label-sm text-on-secondary-container lg:gap-1.5 lg:px-3 lg:py-1 lg:text-label-md">
              <Icon name="verified" className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              <span className="lg:hidden">{messages.home.mobileEyebrow}</span>
              <span className="hidden lg:inline">{messages.home.eyebrow}</span>
            </span>
            <h1
              id="home-title"
              className="font-display text-display-md-mobile text-balance lg:text-display-md"
            >
              <span className="lg:hidden">{messages.home.mobileTitle}</span>
              <span className="hidden lg:inline">{messages.home.title}</span>
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty lg:text-body-lg">
              <span className="lg:hidden">{messages.home.mobileDescription}</span>
              <span className="hidden lg:inline">{messages.home.description}</span>
            </p>
            <div className="pt-gutter-xs">
              <Link
                href="/portal"
                className="inline-flex w-full items-center justify-center rounded-md bg-primary px-gutter-xl py-2.5 text-center font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container hover:text-on-primary-container lg:hidden"
              >
                {messages.home.mobileAction}
              </Link>
              <div className="hidden flex-wrap items-center gap-gutter-sm lg:flex">
                <Link
                  href="/portal"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-gutter-xl py-3 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container hover:text-on-primary-container"
                >
                  {messages.home.action}
                </Link>
                <Link
                  href="#features"
                  className="inline-flex items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-xl py-3 font-label text-label-lg text-on-surface motion-state-change hover:bg-surface-container"
                >
                  {messages.home.secondaryAction}
                </Link>
              </div>
            </div>
          </div>

          <figure className="m-0 overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest lg:rounded-xl">
            <Image
              src="/images/places/uninexus-hero.png"
              alt={messages.home.imageAlt}
              width={1376}
              height={768}
              sizes="(max-width: 1023px) calc(100vw - 2rem), 32rem"
              preload
              className="h-44 w-full object-cover lg:h-64"
            />
            <figcaption className="sr-only">
              {messages.home.imageCaption}
            </figcaption>
            <ul
              aria-label={messages.home.highlightsLabel}
              className="m-0 grid list-none grid-cols-3 gap-gutter-xs p-gutter-sm text-center lg:gap-gutter-sm lg:p-gutter-lg lg:text-left"
            >
              {messages.home.highlights.map((highlight, index) => (
                <li key={highlight.title} className="min-w-0">
                  <p
                    className={`font-headline text-title-md tabular-nums lg:text-headline-md ${
                      index === 1
                        ? "text-secondary"
                        : index === 2
                          ? "text-success"
                          : "text-primary"
                    }`}
                  >
                    {highlight.title}
                  </p>
                  <p className="mt-1 font-body text-label-sm text-on-surface-variant lg:text-label-md">
                    <span className="lg:hidden">{highlight.mobileDescription}</span>
                    <span className="hidden lg:inline">{highlight.description}</span>
                  </p>
                </li>
              ))}
            </ul>
          </figure>
        </section>

        <section
          id="features"
          aria-label={messages.home.sectionTitle}
          className="flex scroll-mt-20 flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <h2 id="features-title" className="font-headline text-title-lg md:text-headline-lg">
              {messages.home.sectionTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {messages.home.sectionDescription}
            </p>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-gutter-sm md:grid-cols-2 md:gap-gutter-md">
            {messages.home.pillars.map((pillar) => (
              <article
                key={pillar.id}
                id={pillar.id}
                className="flex items-start gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md md:h-full md:flex-col md:p-gutter-lg"
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md md:h-11 md:w-11 ${
                    pillar.id === "learning" || pillar.id === "unipoints"
                      ? "bg-secondary-container text-on-secondary-container"
                      : "bg-surface-container text-primary"
                  }`}
                >
                  <Icon
                    name={getContentIcon(pillar.id)}
                    className="h-5 w-5 md:h-[22px] md:w-[22px]"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-headline text-title-md md:text-title-lg">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-body text-body-md text-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="safety"
          aria-label={messages.home.safetyLabel}
          className="scroll-mt-20 rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md md:grid md:grid-cols-3 md:gap-gutter-lg md:rounded-xl md:p-gutter-xl"
        >
          <h2 className="mb-gutter-sm font-headline text-title-lg md:hidden">
            {messages.home.safetyLabel}
          </h2>
          {messages.home.safety.map((item) => (
            <article
              key={item.id}
              className="flex items-start gap-gutter-sm py-gutter-sm first:pt-0 last:pb-0 md:py-0"
            >
              <Icon
                name={getContentIcon(item.id)}
                className={`mt-0.5 h-[22px] w-[22px] shrink-0 ${
                  item.id === "email-verification"
                    ? "text-success"
                    : item.id === "message-privacy"
                      ? "text-primary"
                      : "text-secondary"
                }`}
              />
              <div>
                <h3 className="font-headline text-title-md">{item.title}</h3>
                <p className="mt-1 font-body text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
