"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PortalShell } from "@/components/shell/portal-shell";
import { Icon } from "@/components/ui/icon";
import {
  MARKET_LISTINGS,
  MARKET_SAVED,
  type MarketKind,
} from "@/lib/data";
import messages from "@/messages/vi.json";

type MarketFilter = "all" | MarketKind;

const FILTERS: readonly { id: MarketFilter; label: string }[] = [
  { id: "all", label: messages.market.filters.all },
  { id: "sale", label: messages.market.filters.sale },
  { id: "loan", label: messages.market.filters.loan },
  { id: "exchange", label: messages.market.filters.exchange },
  { id: "service", label: messages.market.filters.service },
];

export function MarketPage() {
  const [activeFilter, setActiveFilter] = useState<MarketFilter>("all");
  const [saved, setSaved] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(MARKET_LISTINGS.map((item) => [item.id, item.saved])),
  );

  const visibleListings =
    activeFilter === "all"
      ? MARKET_LISTINGS
      : MARKET_LISTINGS.filter((item) => item.kind === activeFilter);
  const savedListings = MARKET_LISTINGS.filter((item) => saved[item.id]);

  const marketContext = (
    <div className="flex flex-col gap-gutter-md">
      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">
          {messages.market.context.savedTitle.replace(
            "{count}",
            String(savedListings.length),
          )}
        </h2>
        {savedListings.length > 0 ? (
          <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
            {savedListings.map((item) => (
              <li
                key={item.id}
                className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
              >
                <p className="font-label text-label-md text-on-surface">
                  {item.title}
                </p>
                <div className="mt-1 flex items-center justify-between gap-gutter-sm">
                  <p className="font-body text-label-sm text-secondary">
                    {item.id === "casio-fx580vnx"
                      ? MARKET_SAVED.meta
                      : item.status}
                  </p>
                  <p className="font-label text-label-md tabular-nums text-secondary">
                    {item.price}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-gutter-sm font-body text-body-md text-on-surface-variant">
            {messages.market.noneSaved}
          </p>
        )}
      </section>

      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <h2 className="flex items-center gap-1.5 font-headline text-title-lg text-on-surface">
          <Icon name="shield" className="h-5 w-5 text-secondary" />
          {messages.market.context.safeTitle}
        </h2>
        <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
          {messages.market.context.safeTips.map((tip) => (
            <li
              key={tip}
              className="flex items-start gap-1.5 font-body text-body-md text-on-surface-variant"
            >
              <span aria-hidden="true" className="text-on-surface-variant">
                •
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );

  return (
    <PortalShell
      context={marketContext}
      searchPlaceholder={messages.market.searchPlaceholder}
      action={{
        kind: "link",
        label: messages.market.createAction,
        icon: "storefront",
        href: "/portal/create",
      }}
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md text-on-surface lg:text-headline-lg">
              {messages.market.title}
            </h1>
            <p className="font-body text-label-md text-on-surface-variant lg:text-body-md">
              {messages.market.subtitle}
            </p>
          </div>
          <Link
            href="/portal/create"
            className="inline-flex shrink-0 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md py-1.5 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container lg:hidden"
          >
            {messages.market.mobileCreateAction}
          </Link>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div
            role="group"
            aria-label={messages.market.filters.label}
            className="flex flex-1 items-center gap-gutter-sm overflow-x-auto pb-1"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`shrink-0 rounded-full px-gutter-md py-1.5 font-label text-label-md motion-state-change ${
                    active
                      ? "bg-primary text-on-primary"
                      : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <p className="shrink-0 font-body text-label-md text-on-surface-variant lg:text-body-md">
            {messages.market.openCount.replace(
              "{count}",
              String(visibleListings.length),
            )}
          </p>
        </div>

        {visibleListings.length === 0 ? (
          <p className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg text-center font-body text-body-md text-on-surface-variant">
            {messages.market.empty}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2">
            {visibleListings.map((item) => {
              const isSaved = saved[item.id] ?? false;

              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest"
                >
                  {item.image ? (
                    <div className="relative h-44 w-full lg:h-48">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 1023px) 100vw, 360px"
                        className="object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-surface-container-lowest px-2 py-0.5 font-label text-label-sm text-primary">
                        {item.tag}
                      </span>
                      <span className="absolute right-3 top-3 rounded-full bg-surface-container-lowest px-2 py-0.5 font-label text-label-sm text-secondary">
                        {item.status}
                      </span>
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col gap-gutter-sm p-gutter-md">
                    {item.image ? null : (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-secondary-container px-2 py-0.5 font-label text-label-sm text-on-secondary-container">
                          {item.tag}
                        </span>
                        <span className="rounded-full border border-outline-variant bg-surface-container-lowest px-2 py-0.5 font-label text-label-sm text-secondary">
                          {item.status}
                        </span>
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-headline text-title-md text-on-surface lg:text-title-lg">
                        <Link
                          href={`/portal/market/${item.id}`}
                          className="motion-state-change hover:text-primary"
                        >
                          {item.title}
                        </Link>
                      </h2>
                      <p className="shrink-0 font-headline text-title-md tabular-nums text-secondary lg:text-title-lg">
                        {item.price}
                      </p>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-sm">
                      <div className="flex min-w-0 items-center gap-1.5">
                        {item.seller.avatar ? (
                          <Image
                            src={item.seller.avatar}
                            alt=""
                            width={28}
                            height={28}
                            sizes="28px"
                            className="h-7 w-7 shrink-0 rounded-full border border-outline-variant object-cover"
                          />
                        ) : (
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-sm text-on-primary">
                            {item.seller.initials}
                          </span>
                        )}
                        <span className="truncate font-label text-label-md text-on-surface">
                          {item.seller.name}
                        </span>
                        {item.seller.verified ? (
                          <Icon
                            name="verified"
                            className="h-[15px] w-[15px] shrink-0 text-secondary"
                          />
                        ) : null}
                      </div>
                      <div className="flex shrink-0 items-center gap-gutter-xs">
                        <button
                          type="button"
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? messages.market.unsaveLabel
                              : messages.market.saveLabel
                          }
                          onClick={() =>
                            setSaved((current) => ({
                              ...current,
                              [item.id]: !isSaved,
                            }))
                          }
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-md border bg-surface-container-lowest motion-state-change ${
                            isSaved
                              ? "border-primary text-primary"
                              : "border-outline-variant text-on-surface-variant hover:bg-surface-container"
                          }`}
                        >
                          <Icon name="bookmark" className="h-[18px] w-[18px]" />
                        </button>
                        <button
                          type="button"
                          className={`inline-flex h-10 items-center justify-center gap-gutter-sm px-gutter-md font-label text-label-md motion-state-change ${
                            item.action === "ask"
                              ? "rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                              : "rounded-full bg-primary text-on-primary hover:bg-primary-container"
                          }`}
                        >
                          {messages.market.actions[item.action]}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="lg:hidden">{marketContext}</div>
      </div>
    </PortalShell>
  );
}
