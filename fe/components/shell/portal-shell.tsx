"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/icon";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import {
  PORTAL_CONTACT_NAVIGATION,
  PORTAL_PRIMARY_NAVIGATION,
  PORTAL_SECONDARY_NAVIGATION,
} from "@/lib/portal-navigation";
import { CURRENT_USER, PORTAL_COUNTS } from "@/lib/data";
import messages from "@/messages/vi.json";

export type PortalShellAction =
  | Readonly<{
      kind: "link";
      label: string;
      icon: IconName;
      href: string;
      variant?: "primary" | "secondary";
    }>
  | Readonly<{
      kind: "button";
      label: string;
      icon: IconName;
      variant?: "primary" | "secondary";
      pressed?: boolean;
      onClick?: () => void;
    }>;

type PortalShellProps = Readonly<{
  children: ReactNode;
  context?: ReactNode;
  contextToggleLabel?: string;
  searchPlaceholder?: string;
  action?: PortalShellAction;
  backLink?: Readonly<{ href: string; label: string }>;
  pageTitle?: string;
  mobilePageTitle?: string;
  mobileHeaderAction?: ReactNode;
}>;

const MOBILE_NAVIGATION = [
  {
    id: "feed",
    href: "/portal/feed",
    icon: "home",
    label: messages.portal.mobileNav.feed,
  },
  {
    id: "market",
    href: "/portal/market",
    icon: "storefront",
    label: messages.portal.mobileNav.market,
  },
  {
    id: "mentor",
    href: "/portal/mentor",
    icon: "user-plus",
    label: messages.portal.mobileNav.mentor,
  },
  {
    id: "profile",
    href: "/portal/profile",
    icon: "user",
    label: messages.portal.mobileNav.profile,
  },
] as const;

const CREATE_SHEET_LINKS = [
  {
    id: "doc",
    href: "/portal/create",
    icon: "cloud-upload",
    label: messages.portal.createSheetDoc,
  },
  {
    id: "qa",
    href: "/portal/create",
    icon: "message-circle",
    label: messages.portal.createSheetQa,
  },
  {
    id: "group",
    href: "/portal/create",
    icon: "user-plus",
    label: messages.portal.createSheetGroup,
  },
] as const;

export function PortalShell({
  children,
  context,
  contextToggleLabel,
  searchPlaceholder,
  action,
  backLink,
  pageTitle,
  mobilePageTitle,
  mobileHeaderAction,
}: PortalShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [contextVisible, setContextVisible] = useState(true);
  const [createSheetOpen, setCreateSheetOpen] = useState(false);
  const [notice, setNotice] = useState("");

  function showUnavailable(actionLabel: string) {
    setNotice(messages.portal.unavailable.replace("{action}", actionLabel));
  }

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const primaryLinkClass = (active: boolean) =>
    `flex items-center gap-gutter-sm rounded-md px-gutter-sm py-2.5 font-label text-label-lg motion-state-change focus-visible:outline-none ${
      active
        ? "bg-primary text-on-primary"
        : "text-on-surface hover:bg-surface-container"
    }`;

  const secondaryLinkClass =
    "flex items-center gap-gutter-sm rounded-md px-gutter-sm py-2 font-body text-body-md text-on-surface-variant motion-state-change hover:bg-surface-container hover:text-on-surface";

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <div className="flex min-h-screen">
        <aside
          className={`sticky top-0 hidden h-screen shrink-0 flex-col justify-between border-r border-outline-variant bg-surface-container-lowest lg:flex ${
            collapsed ? "w-[72px]" : "w-60"
          }`}
        >
          <div
            className={`flex flex-col gap-gutter-md p-gutter-md ${
              collapsed ? "items-center" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-gutter-xs">
              <Link
                href="/portal/feed"
                aria-label={messages.brand.logoLabel}
                className="flex items-center gap-gutter-sm rounded-md px-gutter-xs py-gutter-xs"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary">
                  <Icon name="school" className="h-5 w-5" />
                </span>
                {collapsed ? null : (
                  <span className="flex flex-col">
                    <span className="font-headline text-title-lg leading-none text-on-surface">
                      {messages.brand.name}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {messages.portal.subtitle}
                    </span>
                  </span>
                )}
              </Link>
              {collapsed ? null : (
                <button
                  type="button"
                  aria-label={messages.portal.collapseSidebar}
                  aria-expanded={!collapsed}
                  onClick={() => setCollapsed(true)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant motion-state-change hover:bg-surface-container"
                >
                  <Icon name="menu-open" className="h-[18px] w-[18px]" />
                </button>
              )}
            </div>

            {collapsed ? (
              <button
                type="button"
                aria-label={messages.portal.expandSidebar}
                aria-expanded={!collapsed}
                onClick={() => setCollapsed(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant motion-state-change hover:bg-surface-container"
              >
                <Icon name="menu-open" className="h-[18px] w-[18px]" />
              </button>
            ) : null}

            <nav
              aria-label={messages.portal.navigationLabel}
              className="flex flex-col gap-gutter-xs"
            >
              {collapsed ? null : (
                <span className="px-gutter-sm pt-gutter-xs font-label text-label-sm text-on-surface-variant">
                  {messages.portal.sections.primary}
                </span>
              )}
              {PORTAL_PRIMARY_NAVIGATION.map((item) => {
                const active = isActive(item.href);
                const label = messages.portal.navigation[item.id];

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    title={label}
                    aria-label={collapsed ? label : undefined}
                    aria-current={active ? "page" : undefined}
                    className={`${primaryLinkClass(active)} ${
                      collapsed ? "justify-center" : ""
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                    {collapsed ? null : (
                      <span className="truncate">{label}</span>
                    )}
                  </Link>
                );
              })}

              <div className="my-gutter-xs border-t border-outline-variant" />
              {collapsed ? null : (
                <span className="px-gutter-sm font-label text-label-sm text-on-surface-variant">
                  {messages.portal.sections.contact}
                </span>
              )}
              {PORTAL_CONTACT_NAVIGATION.map((item) => {
                const active = isActive(item.href);
                const label = messages.portal.navigation[item.id];
                const count =
                  item.id === "messages"
                    ? PORTAL_COUNTS.messages
                    : PORTAL_COUNTS.notifications;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    title={label}
                    aria-current={active ? "page" : undefined}
                    aria-label={collapsed ? `${label} (${count})` : undefined}
                    className={`flex items-center justify-between gap-gutter-sm rounded-md px-gutter-sm py-2.5 font-label motion-state-change ${
                      active
                        ? "bg-primary text-label-lg text-on-primary"
                        : "text-body-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                    } ${collapsed ? "justify-center" : ""}`}
                  >
                    <span className="flex min-w-0 items-center gap-gutter-sm">
                      <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                      {collapsed ? null : (
                        <span className="truncate">{label}</span>
                      )}
                    </span>
                    {collapsed ? null : (
                      <span
                        className={`rounded-full px-2 py-0.5 font-label text-label-sm tabular-nums ${
                          item.id === "messages"
                            ? "bg-surface-container-lowest text-primary"
                            : "bg-error text-on-error"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </Link>
                );
              })}

              <div className="my-gutter-xs border-t border-outline-variant" />
              {collapsed ? null : (
                <span className="px-gutter-sm font-label text-label-sm text-on-surface-variant">
                  {messages.portal.sections.extended}
                </span>
              )}
              {PORTAL_SECONDARY_NAVIGATION.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  title={messages.portal.navigation[item.id]}
                  aria-label={
                    collapsed ? messages.portal.navigation[item.id] : undefined
                  }
                  className={`${secondaryLinkClass} ${
                    collapsed ? "justify-center" : ""
                  }`}
                >
                  <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                  {collapsed ? null : (
                    <span className="truncate">
                      {messages.portal.navigation[item.id]}
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-t border-outline-variant p-gutter-md">
            <Link
              href="/portal/profile"
              title={CURRENT_USER.name}
              aria-label={CURRENT_USER.name}
              className={`flex items-center gap-gutter-sm rounded-md p-gutter-xs motion-state-change hover:bg-surface-container ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <Image
                src={CURRENT_USER.avatar}
                alt=""
                width={36}
                height={36}
                sizes="36px"
                className="h-9 w-9 shrink-0 rounded-full border border-outline-variant object-cover"
              />
              {collapsed ? null : (
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center gap-1">
                    <span className="truncate font-label text-label-lg text-on-surface">
                      {CURRENT_USER.name}
                    </span>
                    <Icon
                      name="verified"
                      className="h-[15px] w-[15px] shrink-0 text-secondary"
                    />
                  </span>
                  <span className="truncate font-body text-label-md text-on-surface-variant">
                    {CURRENT_USER.meta}
                  </span>
                </span>
              )}
            </Link>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 hidden items-center justify-between gap-gutter-md border-b border-outline-variant bg-surface-container-lowest px-gutter-xl py-gutter-sm lg:flex">
            {backLink ? (
              <div className="flex min-w-0 items-center gap-gutter-md">
                <Link
                  href={backLink.href}
                  className="inline-flex shrink-0 items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-2 font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container"
                >
                  <Icon name="arrow-left" className="h-[18px] w-[18px]" />
                  {backLink.label}
                </Link>
                {pageTitle ? (
                  <h1 className="truncate font-headline text-title-lg text-on-surface">
                    {pageTitle}
                  </h1>
                ) : null}
              </div>
            ) : (
              <form
                role="search"
                onSubmit={(event) => {
                  event.preventDefault();
                  setNotice(messages.portal.searchUnavailable);
                }}
                className="flex max-w-lg flex-1 items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-low px-3 py-2"
              >
              <Icon
                name="search"
                className="h-5 w-5 shrink-0 text-on-surface-variant"
              />
              <input
                type="search"
                aria-label={messages.portal.searchLabel}
                placeholder={searchPlaceholder}
                className="min-w-0 flex-1 border-0 bg-transparent p-0 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
              />
                <kbd className="hidden shrink-0 rounded-sm border border-outline-variant px-1.5 font-mono text-mono-sm text-on-surface-variant xl:inline">
                  {messages.portal.searchShortcut}
                </kbd>
              </form>
            )}

            <div className="flex shrink-0 items-center gap-gutter-sm">
              <Link
                href="/portal/messages"
                title={messages.portal.messagesLabel}
                aria-label={`${messages.portal.messagesLabel} (${messages.portal.messagesUnread})`}
                aria-current={isActive("/portal/messages") ? "page" : undefined}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface-variant motion-state-change hover:bg-surface-container hover:text-on-surface"
              >
                <Icon name="chat" className="h-5 w-5" />
                <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 font-label text-label-sm tabular-nums text-on-primary">
                  {PORTAL_COUNTS.messages}
                </span>
              </Link>
              <Link
                href="/portal/notifications"
                title={messages.portal.notificationsLabel}
                aria-label={`${messages.portal.notificationsLabel} (${messages.portal.notificationsUnread})`}
                aria-current={
                  isActive("/portal/notifications") ? "page" : undefined
                }
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface-variant motion-state-change hover:bg-surface-container hover:text-on-surface"
              >
                <Icon name="bell" className="h-5 w-5" />
                <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1 font-label text-label-sm tabular-nums text-on-error">
                  {PORTAL_COUNTS.notifications}
                </span>
              </Link>
              <ThemeToggle />
              {contextToggleLabel ? (
                <button
                  type="button"
                  aria-pressed={contextVisible}
                  onClick={() => setContextVisible((visible) => !visible)}
                  className="inline-flex min-h-10 items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-2 font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container"
                >
                  <Icon name="panel-left" className="h-[18px] w-[18px]" />
                  <span>{contextToggleLabel}</span>
                </button>
              ) : null}
              {action ? (
                action.kind === "link" ? (
                  <Link
                    href={action.href}
                    className={`inline-flex min-h-10 items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 font-label text-label-lg motion-state-change ${
                      action.variant === "secondary"
                        ? "rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                        : "rounded-full bg-primary text-on-primary hover:bg-primary-container"
                    }`}
                  >
                    <Icon name={action.icon} className="h-[18px] w-[18px]" />
                    <span>{action.label}</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-pressed={action.pressed}
                    onClick={
                      action.onClick ?? (() => showUnavailable(action.label))
                    }
                    className={`inline-flex min-h-10 items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 font-label text-label-lg motion-state-change ${
                      action.variant === "secondary"
                        ? "rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                        : "rounded-full bg-primary text-on-primary hover:bg-primary-container"
                    }`}
                  >
                    <Icon name={action.icon} className="h-[18px] w-[18px]" />
                    <span>{action.label}</span>
                  </button>
                )
              ) : null}
            </div>
          </header>

          <header className="sticky top-0 z-20 flex items-center justify-between gap-gutter-sm border-b border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm lg:hidden">
            {backLink ? (
              <>
                <div className="flex min-w-0 items-center gap-gutter-sm">
                  <Link
                    href={backLink.href}
                    aria-label={backLink.label}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-on-surface"
                  >
                    <Icon name="arrow-left" className="h-5 w-5" />
                  </Link>
                  <h1 className="truncate font-headline text-title-lg text-on-surface">
                    {mobilePageTitle ?? pageTitle}
                  </h1>
                </div>
                <div className="flex shrink-0 items-center gap-gutter-xs">
                  {mobileHeaderAction}
                  <ThemeToggle />
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/portal/feed"
                  className="flex items-center gap-gutter-sm rounded-md"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary">
                    <Icon name="school" className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-headline text-title-lg text-on-surface">
                    {messages.brand.name}
                  </span>
                </Link>
                <div className="flex items-center gap-gutter-xs">
                  <ThemeToggle />
                  <button
                    type="button"
                    aria-label={messages.portal.searchLabel}
                    onClick={() => showUnavailable(messages.portal.searchLabel)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md text-on-surface-variant motion-state-change hover:bg-surface-container"
                  >
                    <Icon name="search" className="h-[22px] w-[22px]" />
                  </button>
                  <Link
                    href="/portal/notifications"
                    aria-label={`${messages.portal.notificationsLabel} (${messages.portal.notificationsUnread})`}
                    aria-current={
                      isActive("/portal/notifications") ? "page" : undefined
                    }
                    className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-on-surface-variant motion-state-change hover:bg-surface-container"
                  >
                    <Icon name="bell" className="h-[22px] w-[22px]" />
                    <span className="absolute right-1.5 top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 font-label text-label-sm tabular-nums text-on-error">
                      {PORTAL_COUNTS.notifications}
                    </span>
                  </Link>
                </div>
              </>
            )}
          </header>

          <div className="flex flex-1">
            <main className="min-w-0 flex-1 px-gutter-md pb-28 pt-gutter-md lg:px-page-margin lg:pb-gutter-xl lg:pt-gutter-xl">
              {notice ? (
                <p
                  role="status"
                  className="mb-gutter-md rounded-md border border-outline-variant bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant"
                >
                  {notice}
                </p>
              ) : null}
              {children}
            </main>

            {context && contextVisible ? (
              <aside className="hidden w-[280px] shrink-0 flex-col gap-gutter-md border-l border-outline-variant bg-surface-container-low px-gutter-md py-gutter-xl lg:flex xl:w-[300px]">
                {context}
              </aside>
            ) : null}
          </div>
        </div>
      </div>

      {createSheetOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={messages.portal.createSheetTitle}
          className="fixed inset-0 z-50 flex flex-col justify-end bg-on-surface/40 lg:hidden"
        >
          <button
            type="button"
            aria-label={messages.portal.createSheetClose}
            onClick={() => setCreateSheetOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default"
          />
          <div className="motion-surface-enter relative rounded-t-2xl border-t border-outline-variant bg-surface-container-lowest p-gutter-lg">
            <div className="mb-gutter-xs flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-on-surface">
                {messages.portal.createSheetTitle}
              </h2>
              <button
                type="button"
                aria-label={messages.portal.createSheetClose}
                onClick={() => setCreateSheetOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-on-surface-variant"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <ul className="m-0 flex list-none flex-col gap-gutter-sm p-0">
              {CREATE_SHEET_LINKS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setCreateSheetOpen(false)}
                    className="flex items-center gap-gutter-sm rounded-md bg-surface-container-low p-gutter-sm font-label text-label-lg text-on-surface"
                  >
                    <Icon
                      name={item.icon}
                      className="h-5 w-5 shrink-0 text-primary"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {backLink ? null : (
      <nav
        aria-label={messages.portal.mobileNavigationLabel}
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 items-center border-t border-outline-variant bg-surface-container-lowest px-gutter-sm py-1.5 lg:hidden"
      >
        <Link
          href={MOBILE_NAVIGATION[0].href}
          aria-current={isActive(MOBILE_NAVIGATION[0].href) ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            isActive(MOBILE_NAVIGATION[0].href)
              ? "text-primary"
              : "text-on-surface-variant"
          }`}
        >
          <Icon name={MOBILE_NAVIGATION[0].icon} className="h-[22px] w-[22px]" />
          <span className="font-label text-label-sm">
            {MOBILE_NAVIGATION[0].label}
          </span>
        </Link>
        <Link
          href={MOBILE_NAVIGATION[1].href}
          aria-current={isActive(MOBILE_NAVIGATION[1].href) ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            isActive(MOBILE_NAVIGATION[1].href)
              ? "text-primary"
              : "text-on-surface-variant"
          }`}
        >
          <Icon name={MOBILE_NAVIGATION[1].icon} className="h-[22px] w-[22px]" />
          <span className="font-label text-label-sm">
            {MOBILE_NAVIGATION[1].label}
          </span>
        </Link>
        <button
          type="button"
          aria-label={messages.portal.createSheetTitle}
          aria-expanded={createSheetOpen}
          onClick={() => setCreateSheetOpen(true)}
          className="flex items-center justify-center"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-on-primary">
            <Icon name="plus" className="h-6 w-6" />
          </span>
        </button>
        <Link
          href={MOBILE_NAVIGATION[2].href}
          aria-current={isActive(MOBILE_NAVIGATION[2].href) ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            isActive(MOBILE_NAVIGATION[2].href)
              ? "text-primary"
              : "text-on-surface-variant"
          }`}
        >
          <Icon name={MOBILE_NAVIGATION[2].icon} className="h-[22px] w-[22px]" />
          <span className="font-label text-label-sm">
            {MOBILE_NAVIGATION[2].label}
          </span>
        </Link>
        <Link
          href={MOBILE_NAVIGATION[3].href}
          aria-current={isActive(MOBILE_NAVIGATION[3].href) ? "page" : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 ${
            isActive(MOBILE_NAVIGATION[3].href)
              ? "text-primary"
              : "text-on-surface-variant"
          }`}
        >
          <Icon name={MOBILE_NAVIGATION[3].icon} className="h-[22px] w-[22px]" />
          <span className="font-label text-label-sm">
            {MOBILE_NAVIGATION[3].label}
          </span>
        </Link>
      </nav>
      )}
    </div>
  );
}
