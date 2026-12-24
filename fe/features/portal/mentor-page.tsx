"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PortalShell } from "@/components/shell/portal-shell";
import { Icon } from "@/components/ui/icon";
import {
  MENTOR_APPLICATION,
  MENTOR_LISTINGS,
  MENTOR_SKILLS,
} from "@/lib/data";
import messages from "@/messages/vi.json";

type MentorFilter = "all" | "team" | "mentor" | "course";

const FILTERS: readonly {
  id: MentorFilter;
  label: string;
  mobileLabel?: string;
}[] = [
  { id: "all", label: messages.mentor.filters.all },
  { id: "team", label: messages.mentor.filters.team },
  {
    id: "mentor",
    label: messages.mentor.filters.mentor,
    mobileLabel: messages.mentor.filters.mentorShort,
  },
  { id: "course", label: messages.mentor.filters.course },
];

export function MentorPage() {
  const [activeFilter, setActiveFilter] = useState<MentorFilter>("all");

  const visibleListings = MENTOR_LISTINGS.filter((item) => {
    if (activeFilter === "all") {
      return true;
    }

    if (activeFilter === "course") {
      return item.course === "INT3306";
    }

    return item.kind === activeFilter;
  });

  const mentorContext = (
    <div className="flex flex-col gap-gutter-md">
      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">
          {messages.mentor.context.applicationTitle}
        </h2>
        <div className="mt-gutter-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm">
          <div className="flex items-start justify-between gap-2">
            <p className="font-label text-label-md text-on-surface">
              {MENTOR_APPLICATION.title}
            </p>
            <span className="shrink-0 rounded-full bg-secondary-container px-2 py-0.5 font-label text-label-sm text-on-secondary-container">
              {messages.mentor.context.pending}
            </span>
          </div>
          <p className="mt-1 font-body text-label-sm text-on-surface-variant">
            {MENTOR_APPLICATION.detail}
          </p>
        </div>
      </section>

      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
        <h2 className="font-headline text-title-lg text-on-surface">
          {messages.mentor.context.skillsTitle}
        </h2>
        <ul className="m-0 mt-gutter-sm flex list-none flex-wrap gap-1.5 p-0">
          {MENTOR_SKILLS.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-secondary-container px-2.5 py-1 font-label text-label-md text-on-secondary-container"
            >
              {skill}
            </li>
          ))}
        </ul>
        <p className="mt-gutter-sm font-body text-label-md text-on-surface-variant">
          {messages.mentor.context.skillsNote}
        </p>
      </section>
    </div>
  );

  return (
    <PortalShell
      context={mentorContext}
      searchPlaceholder={messages.mentor.searchPlaceholder}
      action={{
        kind: "link",
        label: messages.mentor.createAction,
        icon: "user-plus",
        href: "/portal/create",
      }}
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md text-on-surface lg:text-headline-lg">
              {messages.mentor.title}
            </h1>
            <p className="font-body text-label-md text-on-surface-variant lg:text-body-md">
              {messages.mentor.subtitle}
            </p>
          </div>
          <Link
            href="/portal/create"
            className="inline-flex shrink-0 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md py-1.5 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container lg:hidden"
          >
            {messages.mentor.mobileCreateAction}
          </Link>
        </header>

        <div
          role="group"
          aria-label={messages.mentor.filters.label}
          className="flex items-center gap-gutter-sm overflow-x-auto pb-1"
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

        <div className="flex flex-col gap-gutter-md">
          {visibleListings.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md"
            >
              <header className="flex items-start justify-between gap-gutter-sm">
                <div className="flex min-w-0 items-start gap-gutter-sm">
                  {item.avatar ? (
                    <Image
                      src={item.avatar}
                      alt=""
                      width={36}
                      height={36}
                      sizes="36px"
                      className="h-9 w-9 shrink-0 rounded-full border border-outline-variant object-cover"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h2 className="font-headline text-title-md text-on-surface">
                        {item.name}
                      </h2>
                      {item.verified ? (
                        <Icon
                          name="verified"
                          className="h-[15px] w-[15px] shrink-0 text-secondary"
                        />
                      ) : null}
                      {item.kind === "team" && item.course ? (
                        <span className="rounded-full bg-secondary-container px-2.5 py-1 font-mono text-mono-sm text-on-secondary-container">
                          {item.course}
                        </span>
                      ) : null}
                      {item.kind === "mentor" ? (
                        <span className="rounded-full bg-secondary-container px-2.5 py-1 font-label text-label-sm text-on-secondary-container">
                          {messages.mentor.mentorBadge}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 font-body text-label-md text-on-surface-variant">
                      {item.meta}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 font-label text-label-sm ${
                    item.kind === "team"
                      ? "border border-outline-variant bg-surface-container-lowest text-success"
                      : "text-secondary"
                  }`}
                >
                  {item.highlight}
                </span>
              </header>

              {item.title ? (
                <h3 className="text-balance font-headline text-title-md text-on-surface lg:text-title-lg">
                  {item.kind === "team" ? (
                    <Link
                      href={`/portal/mentor/${item.id}`}
                      className="motion-state-change hover:text-primary"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>
              ) : null}
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                {item.description}
              </p>

              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-surface-container px-2.5 py-1 font-label text-label-md text-on-surface-variant"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <footer className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-sm lg:flex-row lg:items-center lg:justify-between">
                <p className="font-body text-label-sm text-on-surface-variant">
                  {item.footnote}
                </p>
                <button
                  type="button"
                  className={`inline-flex w-full items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 font-label text-label-md motion-state-change lg:w-auto ${
                    item.action === "apply"
                      ? "rounded-full bg-primary text-on-primary hover:bg-primary-container"
                      : "rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container"
                  }`}
                >
                  {messages.mentor.actions[item.action]}
                </button>
              </footer>
            </article>
          ))}
        </div>

        <div className="lg:hidden">{mentorContext}</div>
      </div>
    </PortalShell>
  );
}
