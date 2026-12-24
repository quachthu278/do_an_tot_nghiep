"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PortalShell } from "@/components/shell/portal-shell";
import { Icon } from "@/components/ui/icon";
import {
  FEED_CLUB_ITEMS,
  FEED_COURSES,
  FEED_DEADLINES,
  FEED_MARKET_HIGHLIGHT,
  FEED_POSTS,
  type FeedPost,
} from "@/lib/data";
import messages from "@/messages/vi.json";

type FeedFilter = "all" | "docs" | "qa" | "group";

const FILTERS: readonly {
  id: FeedFilter;
  label: string;
  mobileLabel?: string;
}[] = [
  { id: "all", label: messages.feed.filters.all },
  {
    id: "docs",
    label: messages.feed.filters.docs,
    mobileLabel: messages.feed.filters.docsMobile,
  },
  { id: "qa", label: messages.feed.filters.qa },
  { id: "group", label: messages.feed.filters.group },
];

const BADGE_CLASSES: Record<FeedPost["badge"], string> = {
  docs: "bg-surface-container text-primary",
  solved:
    "border border-outline-variant bg-surface-container-lowest text-success",
  group: "bg-secondary-container text-on-secondary-container",
};

export function FeedPage() {
  const [activeFilter, setActiveFilter] = useState<FeedFilter>("all");
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(FEED_POSTS.map((post) => [post.id, post.saved])),
  );
  const [joined, setJoined] = useState(false);

  const visiblePosts =
    activeFilter === "all"
      ? FEED_POSTS
      : FEED_POSTS.filter((post) => post.category === activeFilter);

  const feedContext = (
    <div className="flex flex-col gap-gutter-md">
      <section className="rounded-lg border-2 border-primary bg-surface-container-lowest p-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="flex items-center gap-1.5 font-headline text-title-md text-on-surface">
            <Icon name="clock" className="h-[18px] w-[18px] text-primary" />
            {messages.feed.context.deadlinesTitle}
          </h2>
          <span className="rounded-full bg-error-container px-2 py-0.5 font-label text-label-sm text-on-error-container">
            {messages.feed.context.priority}
          </span>
        </div>
        <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
          {FEED_DEADLINES.map((deadline) => (
            <li
              key={deadline.id}
              className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
            >
              <p className="font-label text-label-md text-on-surface">
                {deadline.title}
              </p>
              <p
                className={`mt-0.5 font-mono text-mono-sm tabular-nums ${
                  deadline.urgent ? "text-warning" : "text-on-surface-variant"
                }`}
              >
                {deadline.time}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-on-surface">
            {messages.feed.context.coursesTitle}
          </h2>
          <span className="font-label text-label-md text-primary">
            {messages.feed.context.customize}
          </span>
        </div>
        <ul className="m-0 mt-gutter-sm flex list-none flex-wrap gap-1.5 p-0">
          {FEED_COURSES.map((course) => (
            <li
              key={course}
              className="rounded-full bg-surface-container px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant"
            >
              {course}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-on-surface">
            {messages.feed.context.clubsTitle}
          </h2>
          <span className="font-label text-label-md text-primary">
            {messages.feed.context.explore}
          </span>
        </div>
        <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
          {FEED_CLUB_ITEMS.map((item) => (
            <li key={item.id}>
              <p className="font-label text-label-md text-on-surface">
                {item.title}
              </p>
              <p className="mt-0.5 font-body text-label-sm text-secondary">
                {item.meta}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-on-surface">
            {messages.feed.context.marketTitle}
          </h2>
          <span className="font-label text-label-md text-primary">
            {messages.feed.context.viewMarket}
          </span>
        </div>
        <div className="mt-gutter-sm">
          <p className="font-label text-label-md text-on-surface">
            {FEED_MARKET_HIGHLIGHT.title}
          </p>
          <div className="mt-0.5 flex items-center justify-between gap-gutter-sm">
            <p className="font-body text-label-sm text-on-surface-variant">
              {FEED_MARKET_HIGHLIGHT.meta}
            </p>
            <p className="font-label text-label-md tabular-nums text-secondary">
              {FEED_MARKET_HIGHLIGHT.price}
            </p>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <PortalShell
      context={feedContext}
      contextToggleLabel={messages.feed.contextToggle}
      searchPlaceholder={messages.feed.searchPlaceholder}
      action={{
        kind: "link",
        label: messages.feed.createAction,
        icon: "edit-square",
        href: "/portal/create",
      }}
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md text-on-surface lg:text-headline-lg">
              {messages.feed.title}
            </h1>
            <p className="font-body text-label-md text-on-surface-variant lg:text-body-md">
              {messages.feed.subtitle}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary-container px-gutter-sm py-1 font-mono text-mono-sm tabular-nums text-on-secondary-container lg:hidden">
            <Icon name="award" className="h-[15px] w-[15px]" />
            <span>{messages.feed.points}</span>
          </span>
        </header>

        <section
          aria-label={messages.feed.deadlineLabel}
          className="flex items-center justify-between gap-gutter-sm rounded-md border border-primary bg-surface-container-lowest p-gutter-sm lg:hidden"
        >
          <div className="flex min-w-0 items-center gap-gutter-sm">
            <Icon name="clock" className="h-5 w-5 shrink-0 text-warning" />
            <div className="min-w-0">
              <p className="truncate font-label text-label-md text-on-surface">
                {FEED_DEADLINES[0].title}
              </p>
              <p className="font-mono text-mono-sm tabular-nums text-warning">
                {FEED_DEADLINES[0].time}
              </p>
            </div>
          </div>
          <span className="shrink-0 font-label text-label-md text-primary">
            {messages.feed.deadlineAction}
          </span>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div
            role="group"
            aria-label={messages.feed.filters.label}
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
          <button
            type="button"
            aria-expanded={advancedOpen}
            aria-controls="feed-advanced-filter"
            onClick={() => setAdvancedOpen((open) => !open)}
            className="hidden shrink-0 items-center justify-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-2 font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container lg:inline-flex"
          >
            <Icon name="sliders" className="h-[18px] w-[18px]" />
            <span>{messages.feed.advancedFilter}</span>
          </button>
          <button
            type="button"
            aria-label={messages.feed.advancedFilter}
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface lg:hidden"
          >
            <Icon name="sliders" className="h-[18px] w-[18px]" />
          </button>
        </div>

        {advancedOpen ? (
          <div
            id="feed-advanced-filter"
            className="hidden grid-cols-3 gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:grid"
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="feed-filter-course"
                className="font-label text-label-sm text-on-surface-variant"
              >
                {messages.feed.courseField}
              </label>
              <select
                id="feed-filter-course"
                defaultValue="all"
                className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-1.5 font-body text-body-md text-on-surface"
              >
                <option value="all">{messages.feed.allCourses}</option>
                {messages.feed.courseOptions.map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="feed-filter-time"
                className="font-label text-label-sm text-on-surface-variant"
              >
                {messages.feed.timeField}
              </label>
              <select
                id="feed-filter-time"
                defaultValue="week"
                className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-1.5 font-body text-body-md text-on-surface"
              >
                {messages.feed.timeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="feed-filter-sort"
                className="font-label text-label-sm text-on-surface-variant"
              >
                {messages.feed.sortField}
              </label>
              <select
                id="feed-filter-sort"
                defaultValue="newest"
                className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-1.5 font-body text-body-md text-on-surface"
              >
                {messages.feed.sortOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-gutter-md">
          {visiblePosts.map((post) => {
            const isLiked = liked[post.id] ?? false;
            const isSaved = saved[post.id] ?? false;

            return (
              <article
                key={post.id}
                className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md"
              >
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex min-w-0 items-center gap-gutter-sm">
                    {post.author.avatar ? (
                      <Image
                        src={post.author.avatar}
                        alt=""
                        width={36}
                        height={36}
                        sizes="36px"
                        className="h-9 w-9 shrink-0 rounded-full border border-outline-variant object-cover"
                      />
                    ) : (
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-label-md text-on-primary">
                        {post.author.initials}
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <h2 className="truncate font-headline text-title-md text-on-surface">
                          {post.author.name}
                        </h2>
                        {post.author.verified ? (
                          <Icon
                            name="verified"
                            className="h-[15px] w-[15px] shrink-0 text-secondary"
                          />
                        ) : null}
                      </div>
                      <p className="truncate font-body text-label-md text-on-surface-variant">
                        {post.meta}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {post.course ? (
                      <span className="inline-flex rounded-full bg-secondary-container px-2.5 py-1 font-mono text-mono-sm text-on-secondary-container">
                        {post.course}
                      </span>
                    ) : null}
                    <span
                      className={`rounded-full px-2 py-0.5 font-label text-label-sm ${BADGE_CLASSES[post.badge]}`}
                    >
                      {messages.feed.badges[post.badge]}
                    </span>
                    {post.category === "group" ? (
                      <button
                        type="button"
                        onClick={() => setJoined((value) => !value)}
                        className="rounded-full bg-primary px-gutter-sm py-1 font-label text-label-sm text-on-primary motion-state-change hover:bg-primary-container"
                      >
                        {joined ? messages.feed.joined : messages.feed.joinGroup}
                      </button>
                    ) : (
                      <button
                        type="button"
                        aria-label={messages.feed.moreLabel}
                        className="hidden h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container lg:inline-flex"
                      >
                        <Icon name="ellipsis" className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                </header>

                <h3 className="text-balance font-headline text-title-md text-on-surface lg:text-title-lg">
                  <Link
                    href={`/portal/feed/${post.id}`}
                    className="motion-state-change hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-pretty font-body text-body-md text-on-surface-variant">
                  {post.body}
                </p>

                {post.attachment ? (
                  <div className="flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <div className="flex min-w-0 items-center gap-gutter-sm">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary">
                          <Icon
                            name="file-text"
                            className="h-[18px] w-[18px]"
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-label text-label-md text-on-surface">
                            {post.attachment.name}
                          </p>
                          <p className="font-mono text-mono-sm text-on-surface-variant">
                            {post.attachment.meta}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={messages.feed.download}
                        className="inline-flex h-9 shrink-0 items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-sm text-primary motion-state-change hover:bg-surface-container"
                      >
                        <Icon name="download" className="h-[18px] w-[18px]" />
                        <span className="font-label text-label-md">
                          {messages.feed.download}
                        </span>
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs border-t border-outline-variant pt-gutter-xs">
                      <span className="font-body text-label-sm text-on-surface-variant">
                        {messages.feed.aiNote}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-secondary-container px-gutter-md py-1.5 font-label text-label-md text-on-secondary-container"
                        >
                          <Icon name="sparkles" className="h-3.5 w-3.5" />
                          <span>{messages.feed.aiSummary}</span>
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-md py-1.5 font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container"
                        >
                          {messages.feed.aiQuiz}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : null}

                {post.bestAnswer ? (
                  <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm">
                    <div className="flex items-start gap-2">
                      <Icon
                        name="check-circle"
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 text-success"
                      />
                      <div>
                        <p className="font-label text-label-md text-success">
                          {messages.feed.bestAnswer} • {post.bestAnswer.author}
                        </p>
                        <p className="mt-1 font-body text-body-md text-on-surface-variant">
                          {post.bestAnswer.text}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                {post.image ? (
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    width={1376}
                    height={768}
                    sizes="(max-width: 1023px) calc(100vw - 4rem), 640px"
                    className="h-40 w-full rounded-md border border-outline-variant object-cover lg:h-56"
                  />
                ) : null}

                <footer className="flex items-center justify-between border-t border-outline-variant pt-gutter-sm">
                  <div className="flex items-center gap-gutter-md">
                    <button
                      type="button"
                      aria-pressed={isLiked}
                      aria-label={
                        isLiked
                          ? messages.feed.unlikeLabel
                          : messages.feed.likeLabel
                      }
                      onClick={() =>
                        setLiked((current) => ({
                          ...current,
                          [post.id]: !isLiked,
                        }))
                      }
                      className={`inline-flex items-center gap-1 font-label text-label-md motion-state-change ${
                        isLiked ? "text-primary" : "text-on-surface-variant"
                      }`}
                    >
                      <Icon name="thumb-up" className="h-[18px] w-[18px]" />
                      <span className="tabular-nums">
                        {post.likes + (isLiked ? 1 : 0)}
                      </span>
                      <span>{messages.feed.helpful}</span>
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 font-label text-label-md text-on-surface-variant"
                    >
                      <Icon
                        name="message-circle"
                        className="h-[18px] w-[18px]"
                      />
                      <span className="tabular-nums">{post.comments}</span>
                      <span>{messages.feed.comment}</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    aria-label={
                      isSaved ? messages.feed.unsaveLabel : messages.feed.saveLabel
                    }
                    onClick={() =>
                      setSaved((current) => ({
                        ...current,
                        [post.id]: !isSaved,
                      }))
                    }
                    className={`inline-flex items-center gap-1 font-label text-label-md motion-state-change ${
                      isSaved ? "text-primary" : "text-on-surface-variant"
                    }`}
                  >
                    <Icon name="bookmark" className="h-[18px] w-[18px]" />
                    <span>
                      {isSaved ? messages.feed.saved : messages.feed.save}
                    </span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>

        <div className="lg:hidden">{feedContext}</div>
      </div>

      {mobileFilterOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={messages.feed.advancedFilter}
          className="fixed inset-0 z-50 flex flex-col justify-end bg-on-surface/40 lg:hidden"
        >
          <button
            type="button"
            aria-label={messages.feed.advancedFilterClose}
            onClick={() => setMobileFilterOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default"
          />
          <div className="motion-surface-enter relative flex flex-col gap-gutter-md rounded-t-2xl border-t border-outline-variant bg-surface-container-lowest p-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-on-surface">
                {messages.feed.advancedFilter}
              </h2>
              <button
                type="button"
                aria-label={messages.feed.advancedFilterClose}
                onClick={() => setMobileFilterOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md p-1.5 text-on-surface-variant"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <label
                htmlFor="feed-mobile-course"
                className="font-label text-label-md text-on-surface-variant"
              >
                {messages.feed.courseField}
              </label>
              <select
                id="feed-mobile-course"
                defaultValue="all"
                className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-2 font-body text-body-md text-on-surface"
              >
                <option value="all">{messages.feed.allCourses}</option>
                {messages.feed.courseOptions.map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <label
                htmlFor="feed-mobile-time"
                className="font-label text-label-md text-on-surface-variant"
              >
                {messages.feed.timeField}
              </label>
              <select
                id="feed-mobile-time"
                defaultValue={messages.feed.timeOptions[0]}
                className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-2 font-body text-body-md text-on-surface"
              >
                {messages.feed.timeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <label
                htmlFor="feed-mobile-sort"
                className="font-label text-label-md text-on-surface-variant"
              >
                {messages.feed.sortField}
              </label>
              <select
                id="feed-mobile-sort"
                defaultValue={messages.feed.sortOptions[0]}
                className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-2 font-body text-body-md text-on-surface"
              >
                {messages.feed.sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
            >
              {messages.feed.applyFilter}
            </button>
          </div>
        </div>
      ) : null}
    </PortalShell>
  );
}
