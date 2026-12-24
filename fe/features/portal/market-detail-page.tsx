"use client";

import { useState } from "react";
import Image from "next/image";
import { PortalShell } from "@/components/shell/portal-shell";
import { Icon } from "@/components/ui/icon";
import {
  MARKET_LISTINGS,
  MARKET_LISTING_DETAILS,
} from "@/lib/data";
import messages from "@/messages/vi.json";

export function MarketListingDetailPage({
  listingId,
}: Readonly<{ listingId: string }>) {
  const listing = MARKET_LISTINGS.find((item) => item.id === listingId);
  const detail = MARKET_LISTING_DETAILS[listingId];
  const [saved, setSaved] = useState(listing?.saved ?? false);
  const [notice, setNotice] = useState("");

  if (!listing || !detail) {
    return null;
  }

  function contactSeller() {
    setNotice(messages.marketDetail.contactUnavailable);
  }

  const mobileBookmark = (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={
        saved ? messages.marketDetail.unsaveLabel : messages.marketDetail.saveLabel
      }
      onClick={() => setSaved((value) => !value)}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-md motion-state-change ${
        saved ? "text-primary" : "text-on-surface-variant"
      }`}
    >
      <Icon name="bookmark" className="h-5 w-5" />
    </button>
  );

  const noticeBanner = notice ? (
    <p
      role="status"
      className="rounded-md border border-outline-variant bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant"
    >
      {notice}
    </p>
  ) : null;

  const marketContext = (
    <div className="flex flex-col gap-gutter-md">
      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          {listing.seller.avatar ? (
            <Image
              src={listing.seller.avatar}
              alt=""
              width={48}
              height={48}
              sizes="48px"
              className="h-12 w-12 shrink-0 rounded-full border border-outline-variant object-cover"
            />
          ) : (
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-md text-on-primary">
              {listing.seller.initials}
            </span>
          )}
          <div className="min-w-0">
            <p className="flex items-center gap-1 font-headline text-title-md text-on-surface">
              <span className="truncate">{listing.seller.name}</span>
              {listing.seller.verified ? (
                <Icon
                  name="verified"
                  className="h-4 w-4 shrink-0 text-secondary"
                />
              ) : null}
            </p>
            <p className="font-body text-label-md text-on-surface-variant">
              {detail.sellerMeta}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={contactSeller}
          className="mt-gutter-md inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
        >
          {messages.marketDetail.sellerAction}
        </button>
      </section>

      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">
          {messages.marketDetail.safetyTitle}
        </h2>
        <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
          {messages.marketDetail.safetyText}
        </p>
      </section>
    </div>
  );

  return (
    <PortalShell
      backLink={{ href: "/portal/market", label: messages.marketDetail.back }}
      pageTitle={messages.marketDetail.title}
      context={marketContext}
      action={{
        kind: "button",
        label: saved ? messages.marketDetail.saved : messages.marketDetail.save,
        icon: "bookmark",
        variant: "secondary",
        pressed: saved,
        onClick: () => setSaved((value) => !value),
      }}
      mobileHeaderAction={mobileBookmark}
    >
      <div className="hidden flex-col gap-gutter-md lg:flex">
        <article className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
          {detail.imageUrl ? (
            <div className="relative h-[270px] w-full">
              <Image
                src={detail.imageUrl}
                alt={detail.title}
                fill
                sizes="(max-width: 1279px) 70vw, 660px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex h-48 items-center justify-center bg-surface-container text-primary">
              <Icon name="storefront" className="h-12 w-12" />
            </div>
          )}
          <div className="flex flex-col gap-gutter-md p-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="rounded-full bg-secondary-container px-gutter-md py-1 font-label text-label-sm text-on-secondary-container">
                {detail.tag}
              </span>
              <p className="font-headline text-headline-md tabular-nums text-secondary">
                {detail.price}
              </p>
            </div>
            <h2 className="text-balance font-headline text-headline-lg text-on-surface">
              {detail.title}
            </h2>
            <p className="text-pretty font-body text-body-lg text-on-surface-variant">
              {detail.description}
            </p>
            <div className="grid grid-cols-2 gap-gutter-md border-t border-outline-variant pt-gutter-md">
              <div className="rounded-md bg-surface-container-low p-gutter-sm">
                <p className="font-label text-label-sm text-on-surface-variant">
                  {messages.marketDetail.locationLabel}
                </p>
                <p className="mt-0.5 font-label text-label-lg text-on-surface">
                  {detail.location}
                </p>
              </div>
              <div className="rounded-md bg-surface-container-low p-gutter-sm">
                <p className="font-label text-label-sm text-on-surface-variant">
                  {messages.marketDetail.postedLabel}
                </p>
                <p className="mt-0.5 font-label text-label-lg text-on-surface">
                  {detail.postedAt}
                </p>
              </div>
            </div>
          </div>
        </article>
        {noticeBanner}
      </div>

      <div className="flex flex-col gap-gutter-md lg:hidden">
        {detail.imageUrl ? (
          <div className="relative -mx-gutter-md -mt-gutter-md h-56 overflow-hidden">
            <Image
              src={detail.imageUrl}
              alt={detail.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex h-40 items-center justify-center rounded-lg bg-surface-container text-primary">
            <Icon name="storefront" className="h-12 w-12" />
          </div>
        )}

        <article className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="rounded-full bg-secondary-container px-2.5 py-1 font-label text-label-sm text-on-secondary-container">
              {detail.tag}
            </span>
            <p className="font-headline text-headline-md tabular-nums text-secondary">
              {detail.price}
            </p>
          </div>
          <h2 className="text-balance font-headline text-headline-md text-on-surface">
            {detail.title}
          </h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            {detail.description}
          </p>
          <p className="font-body text-label-md text-on-surface-variant">
            {detail.location} • {detail.postedAt}
          </p>
        </article>

        <section className="flex items-center gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          {listing.seller.avatar ? (
            <Image
              src={listing.seller.avatar}
              alt=""
              width={44}
              height={44}
              sizes="44px"
              className="h-11 w-11 shrink-0 rounded-full border border-outline-variant object-cover"
            />
          ) : (
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-label text-label-sm text-on-primary">
              {listing.seller.initials}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate font-label text-label-lg text-on-surface">
              {listing.seller.name}
            </p>
            <p className="font-body text-label-md text-on-surface-variant">
              {detail.sellerMeta}
            </p>
          </div>
          {listing.seller.verified ? (
            <Icon
              name="verified"
              className="h-5 w-5 shrink-0 text-secondary"
            />
          ) : null}
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="font-headline text-title-lg text-on-surface">
            {messages.marketDetail.safetyTitle}
          </h2>
          <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
            {messages.marketDetail.safetyText}
          </p>
        </section>

        {noticeBanner}

        <div className="h-14" aria-hidden="true" />

        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm lg:hidden">
          <button
            type="button"
            onClick={contactSeller}
            className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
          >
            {messages.marketDetail.sellerAction}
          </button>
        </div>
      </div>
    </PortalShell>
  );
}
