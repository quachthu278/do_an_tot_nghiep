import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Icon } from "@/components/ui/icon";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { QuickCreateMenu } from "@/components/shell/quick-create-menu";
import { PORTAL_NAVIGATION } from "@/lib/portal-navigation";
import messages from "@/messages/vi.json";

export function PortalShell({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-gutter-md px-gutter-md sm:px-page-margin">
          <div className="flex min-w-0 items-center gap-gutter-md">
            <BrandLogo />
            <span className="hidden border-l border-outline-variant pl-gutter-md font-label text-label-lg text-on-surface-variant sm:inline">
              {messages.portal.title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-gutter-sm">
            <Link
              href="/"
              className="hidden min-h-10 items-center rounded-md px-gutter-sm font-label text-label-lg text-on-surface-variant motion-state-change hover:bg-surface-container sm:inline-flex"
            >
              {messages.portal.backToLanding}
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1600px] grid-cols-1 md:grid-cols-[72px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_300px]">
        <aside className="hidden border-r border-outline-variant bg-surface-container-lowest md:flex md:flex-col">
          <p className="hidden px-gutter-md pb-gutter-sm pt-gutter-lg font-label text-label-md text-on-surface-variant xl:block">
            {messages.portal.title}
          </p>
          <nav
            aria-label={messages.portal.navigationLabel}
            className="flex-1 px-gutter-sm py-gutter-md xl:px-gutter-md"
          >
            <ul className="m-0 flex list-none flex-col gap-gutter-xs p-0">
              {PORTAL_NAVIGATION.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-label={messages.portal.navigation[item.id]}
                    title={messages.portal.navigation[item.id]}
                    className="flex min-h-11 items-center justify-center gap-gutter-sm rounded-md px-gutter-sm text-on-surface-variant motion-state-change hover:bg-surface-container hover:text-on-surface xl:justify-start"
                  >
                    <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                    <span className="hidden font-label text-label-lg xl:inline">
                      {messages.portal.navigation[item.id]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="min-w-0 pb-24 md:pb-gutter-xl">{children}</main>

        <aside className="hidden border-l border-outline-variant bg-surface-container-low px-gutter-md py-section xl:block">
          <h2 className="font-headline text-title-lg text-on-surface">
            {messages.portal.contextTitle}
          </h2>
          <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
            {messages.portal.contextDescription}
          </p>
          <nav
            aria-label={messages.portal.quickMenuLabel}
            className="mt-gutter-md"
          >
            <ul className="m-0 flex list-none flex-col gap-gutter-xs p-0">
              {PORTAL_NAVIGATION.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="flex min-h-10 items-center gap-gutter-sm rounded-md px-gutter-sm font-label text-label-lg text-on-surface-variant motion-state-change hover:bg-surface-container hover:text-on-surface"
                  >
                    <Icon name={item.icon} className="h-4 w-4 shrink-0" />
                    {messages.portal.navigation[item.id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <nav
        aria-label={messages.portal.mobileNavigationLabel}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant bg-surface-container-lowest md:hidden"
      >
        <ul className="mx-auto m-0 grid max-w-xl list-none grid-cols-5 gap-1 px-gutter-sm py-gutter-xs">
          {PORTAL_NAVIGATION.map((item) => (
            <li key={item.id} className="min-w-0">
              <Link
                href={item.href}
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-md px-1 py-1 text-on-surface-variant motion-state-change hover:bg-surface-container hover:text-on-surface"
              >
                <Icon name={item.icon} className="h-5 w-5" />
                <span className="font-label text-label-sm">
                  {messages.portal.navigation[item.id]}
                </span>
              </Link>
            </li>
          ))}
          <QuickCreateMenu />
        </ul>
      </nav>
    </div>
  );
}
