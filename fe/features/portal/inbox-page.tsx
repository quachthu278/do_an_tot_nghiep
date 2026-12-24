"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import { PortalShell } from "@/components/shell/portal-shell";
import { Icon } from "@/components/ui/icon";
import {
  INBOX_CONVERSATIONS,
  INBOX_NOTIFICATIONS,
  INBOX_THREAD,
  PORTAL_COUNTS,
} from "@/lib/data";
import messages from "@/messages/vi.json";

export type InboxTab = "messages" | "notifications";

const TABS: readonly InboxTab[] = ["messages", "notifications"];
const ACTIVE_CONVERSATION_ID = INBOX_CONVERSATIONS[0].id;

export function InboxPage({
  initialTab,
}: Readonly<{ initialTab: InboxTab }>) {
  const [activeTab, setActiveTab] = useState<InboxTab>(initialTab);
  const [notice, setNotice] = useState("");
  const text = messages.inbox;

  const priceLabel = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: INBOX_THREAD.currency,
    maximumFractionDigits: 0,
  }).format(INBOX_THREAD.price);

  function tabLabel(tab: InboxTab) {
    const count =
      tab === "messages" ? PORTAL_COUNTS.messages : PORTAL_COUNTS.notifications;

    return text.tabs[tab].replace("{count}", String(count));
  }

  function handleCompose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(text.sendUnavailable);
  }

  return (
    <PortalShell
      searchPlaceholder={text.searchPlaceholder}
      action={{ kind: "button", label: text.markAllRead, icon: "done-all" }}
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-md text-on-surface lg:text-headline-lg">
              {text.title}
            </h1>
            <p className="font-body text-label-md text-on-surface-variant lg:text-body-md">
              {text.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setNotice(
                messages.portal.unavailable.replace(
                  "{action}",
                  text.markAllRead,
                ),
              )
            }
            className="shrink-0 font-label text-label-md text-primary motion-state-change hover:underline lg:hidden"
          >
            {text.markAllRead}
          </button>
          <div
            role="tablist"
            aria-label={text.tabsLabel}
            className="grid w-full grid-cols-2 gap-gutter-xs rounded-md border border-outline-variant bg-surface-container p-1 lg:inline-flex lg:w-auto"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-sm py-1.5 font-label text-label-md motion-state-change lg:px-gutter-md lg:py-1 ${
                    active
                      ? "bg-surface-container-lowest text-on-surface shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {tabLabel(tab)}
                </button>
              );
            })}
          </div>
        </header>

        {notice ? (
          <p
            role="status"
            className="rounded-md border border-outline-variant bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant"
          >
            {notice}
          </p>
        ) : null}

        <div className="flex flex-col gap-gutter-md lg:grid lg:min-h-[480px] lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-0 lg:overflow-hidden lg:rounded-lg lg:border lg:border-outline-variant lg:bg-surface-container-lowest">
          <section
            aria-label={text.listLabel}
            className="flex flex-col gap-gutter-sm lg:gap-gutter-xs lg:border-r lg:border-outline-variant lg:p-gutter-md"
          >
            {activeTab === "messages"
              ? INBOX_CONVERSATIONS.map((item) => {
                  const active = item.id === ACTIVE_CONVERSATION_ID;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() =>
                        setNotice(
                          active ? "" : text.unavailableConversation,
                        )
                      }
                      className={`flex items-center gap-gutter-sm rounded-lg border p-gutter-md text-left motion-state-change lg:rounded-md lg:p-gutter-sm ${
                        active
                          ? "border-primary bg-surface-container-lowest lg:bg-surface-container"
                          : "border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low"
                      }`}
                    >
                      {item.avatar ? (
                        <Image
                          src={item.avatar}
                          alt=""
                          width={44}
                          height={44}
                          sizes="44px"
                          className="h-11 w-11 shrink-0 rounded-full object-cover lg:h-10 lg:w-10"
                        />
                      ) : (
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-md text-on-primary lg:h-10 lg:w-10">
                          {item.initials}
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-gutter-sm">
                          <span className="truncate font-headline text-title-md text-on-surface lg:font-label lg:text-label-lg">
                            {item.name}
                          </span>
                          {item.unread > 0 ? (
                            <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 font-label text-label-sm tabular-nums text-on-primary">
                              {item.unread}
                            </span>
                          ) : (
                            <span
                              className={`shrink-0 font-mono text-mono-sm ${
                                active
                                  ? "text-primary"
                                  : "text-on-surface-variant"
                              }`}
                            >
                              {item.time}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block truncate font-body text-body-md text-on-surface-variant lg:text-label-md">
                          {item.preview}
                        </span>
                      </span>
                    </button>
                  );
                })
              : INBOX_NOTIFICATIONS.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex items-start gap-gutter-sm rounded-lg border p-gutter-md lg:rounded-md lg:p-gutter-sm ${
                      index === 0
                        ? "border-primary bg-surface-container-lowest lg:bg-surface-container"
                        : "border-outline-variant bg-surface-container-lowest lg:border-transparent lg:bg-surface-container-low"
                    }`}
                  >
                    <Icon
                      name={item.icon}
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        index === 0 ? "text-primary" : "text-secondary"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-on-surface">
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-body text-label-sm text-on-surface-variant">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
          </section>

          <section
            aria-label={text.thread.label}
            className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:rounded-none lg:border-0 lg:bg-surface lg:p-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-sm">
                <div className="flex min-w-0 items-center gap-gutter-sm">
                  <Image
                    src={INBOX_THREAD.image}
                    alt=""
                    width={40}
                    height={40}
                    sizes="40px"
                    className="h-10 w-10 shrink-0 rounded-sm object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-label text-label-md text-on-surface">
                      {INBOX_THREAD.title}
                    </p>
                    <p className="font-mono text-mono-sm tabular-nums text-secondary">
                      {priceLabel} • {text.thread.status}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNotice(text.completeUnavailable)}
                  className="shrink-0 rounded-full bg-primary px-gutter-md py-1.5 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container"
                >
                  {text.thread.complete}
                </button>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {INBOX_THREAD.messages.map((message) =>
                  message.from === "me" ? (
                    <div
                      key={message.id}
                      className="max-w-md self-end rounded-lg bg-primary p-gutter-md text-on-primary"
                    >
                      <p className="font-body text-body-md">{message.text}</p>
                      <span className="font-mono text-mono-sm opacity-80">
                        {message.time} • {text.thread.seen}
                      </span>
                    </div>
                  ) : (
                    <div
                      key={message.id}
                      className="max-w-md self-start rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md"
                    >
                      <p className="font-body text-body-md text-on-surface">
                        {message.text}
                      </p>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {message.time}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>

            <form
              onSubmit={handleCompose}
              className="flex items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xs"
            >
              <input
                type="text"
                aria-label={text.thread.composerLabel}
                placeholder={text.thread.composerPlaceholder}
                className="min-w-0 flex-1 border-0 bg-transparent px-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-gutter-lg py-2 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container"
              >
                {text.thread.send}
              </button>
            </form>
          </section>
        </div>
      </div>
    </PortalShell>
  );
}
