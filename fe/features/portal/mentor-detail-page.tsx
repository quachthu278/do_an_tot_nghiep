"use client";

import { useState } from "react";
import Image from "next/image";
import { PortalShell } from "@/components/shell/portal-shell";
import { MENTOR_TEAM_DETAIL } from "@/lib/data";
import messages from "@/messages/vi.json";

export function MentorDetailPage() {
  const [notice, setNotice] = useState("");

  function applyToTeam() {
    setNotice(messages.mentorDetail.applyNotice);
  }

  const noticeBanner = notice ? (
    <p
      role="status"
      className="rounded-md border border-outline-variant bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant"
    >
      {notice}
    </p>
  ) : null;

  const mentorContext = (
    <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
      <h2 className="font-headline text-title-lg text-on-surface">
        {messages.mentorDetail.applyTitle}
      </h2>
      <p className="mt-gutter-sm font-body text-body-md text-on-surface-variant">
        {MENTOR_TEAM_DETAIL.meetingNote}
      </p>
      <button
        type="button"
        onClick={applyToTeam}
        className="mt-gutter-md inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
      >
        {messages.mentorDetail.applyAction}
      </button>
      {notice ? (
        <p
          role="status"
          className="mt-gutter-sm rounded-md bg-surface-container px-gutter-sm py-gutter-xs font-body text-label-md text-on-surface-variant"
        >
          {notice}
        </p>
      ) : null}
    </section>
  );

  return (
    <PortalShell
      backLink={{ href: "/portal/mentor", label: messages.mentorDetail.back }}
      pageTitle={messages.mentorDetail.title}
      mobilePageTitle={messages.mentorDetail.mobileTitle}
      context={mentorContext}
    >
      <div className="hidden flex-col gap-gutter-md lg:flex">
        <article className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="rounded-full bg-secondary-container px-gutter-md py-1 font-mono text-mono-sm text-on-secondary-container">
              {MENTOR_TEAM_DETAIL.membersInfo}
            </span>
            <span className="font-mono text-mono-sm text-warning">
              {MENTOR_TEAM_DETAIL.deadline}
            </span>
          </div>
          <h2 className="text-balance font-headline text-headline-lg text-on-surface">
            {MENTOR_TEAM_DETAIL.title}
          </h2>
          <p className="text-pretty font-body text-body-lg text-on-surface-variant">
            {MENTOR_TEAM_DETAIL.description}
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {MENTOR_TEAM_DETAIL.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-surface-container px-2.5 py-1 font-label text-label-md text-on-surface-variant"
              >
                {tag}
              </li>
            ))}
          </ul>
        </article>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            {messages.mentorDetail.membersTitle.replace(
              "{count}",
              String(MENTOR_TEAM_DETAIL.members.length),
            )}
          </h2>
          <ul className="m-0 mt-gutter-md grid list-none grid-cols-3 gap-gutter-md p-0">
            {MENTOR_TEAM_DETAIL.members.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
              >
                <Image
                  src={member.avatar}
                  alt=""
                  width={36}
                  height={36}
                  sizes="36px"
                  className="h-9 w-9 shrink-0 rounded-full border border-outline-variant object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-label text-label-md text-on-surface">
                    {member.name}
                  </p>
                  <p className="truncate font-body text-label-sm text-on-surface-variant">
                    {member.role}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex flex-col gap-gutter-md lg:hidden">
        <article className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="rounded-full bg-secondary-container px-2.5 py-1 font-mono text-mono-sm text-on-secondary-container">
              {MENTOR_TEAM_DETAIL.membersInfo}
            </span>
            <span className="font-mono text-mono-sm text-warning">
              {MENTOR_TEAM_DETAIL.deadline}
            </span>
          </div>
          <h2 className="text-balance font-headline text-title-lg text-on-surface">
            {MENTOR_TEAM_DETAIL.title}
          </h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            {MENTOR_TEAM_DETAIL.description}
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {MENTOR_TEAM_DETAIL.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-surface-container px-2.5 py-1 font-label text-label-md text-on-surface-variant"
              >
                {tag}
              </li>
            ))}
          </ul>
        </article>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="font-headline text-title-md text-on-surface">
            {messages.mentorDetail.membersTitleMobile.replace(
              "{count}",
              String(MENTOR_TEAM_DETAIL.members.length),
            )}
          </h2>
          <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
            {MENTOR_TEAM_DETAIL.members.map((member) => (
              <li key={member.id} className="flex items-center gap-gutter-sm">
                <Image
                  src={member.avatar}
                  alt=""
                  width={36}
                  height={36}
                  sizes="36px"
                  className="h-9 w-9 shrink-0 rounded-full border border-outline-variant object-cover"
                />
                <p className="truncate font-label text-label-md text-on-surface">
                  {member.name} • {member.role}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="font-headline text-title-md text-on-surface">
            {messages.mentorDetail.applyTitle}
          </h2>
          <p className="mt-gutter-sm font-body text-body-md text-on-surface-variant">
            {MENTOR_TEAM_DETAIL.meetingNote}
          </p>
        </section>

        {noticeBanner}

        <div className="h-14" aria-hidden="true" />

        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm lg:hidden">
          <button
            type="button"
            onClick={applyToTeam}
            className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
          >
            {messages.mentorDetail.applyAction}
          </button>
        </div>
      </div>
    </PortalShell>
  );
}
