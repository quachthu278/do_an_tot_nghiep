"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PortalShell } from "@/components/shell/portal-shell";
import { Icon } from "@/components/ui/icon";
import {
  CURRENT_USER,
  PROFILE_ACTIVITIES,
  PROFILE_BADGES,
  PROFILE_PRIVACY,
  PROFILE_PROJECTS,
} from "@/lib/data";
import messages from "@/messages/vi.json";

type ProfileTab = "badges" | "activity" | "projects";

const TABS: readonly { id: ProfileTab; label: string }[] = [
  { id: "badges", label: messages.profile.tabs.badges },
  { id: "activity", label: messages.profile.tabs.activity },
  { id: "projects", label: messages.profile.tabs.projects },
];

function PrivacyRows({
  values,
  onToggle,
  idPrefix,
}: Readonly<{
  values: Record<string, boolean>;
  onToggle: (id: string) => void;
  idPrefix: string;
}>) {
  return (
    <ul className="m-0 flex list-none flex-col gap-gutter-sm p-0">
      {PROFILE_PRIVACY.map((item) => {
        const checked = values[item.id] ?? item.defaultChecked;

        return (
          <li
            key={item.id}
            className="flex items-center justify-between gap-gutter-md"
          >
            <div className="min-w-0">
              <p
                id={`${idPrefix}-${item.id}-label`}
                className="font-label text-label-md text-on-surface"
              >
                {item.title}
              </p>
              <p className="font-body text-label-sm text-on-surface-variant">
                {item.detail}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={checked}
              aria-labelledby={`${idPrefix}-${item.id}-label`}
              onClick={() => onToggle(item.id)}
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border motion-state-change ${
                checked
                  ? "border-primary bg-primary"
                  : "border-outline bg-surface-container"
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-block h-3.5 w-3.5 rounded-full motion-state-change ${
                  checked
                    ? "translate-x-[18px] bg-on-primary"
                    : "translate-x-0.5 bg-surface-container-lowest"
                }`}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("badges");
  const [privacy, setPrivacy] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      PROFILE_PRIVACY.map((item) => [item.id, item.defaultChecked]),
    ),
  );
  const [notice, setNotice] = useState("");

  function togglePrivacy(id: string) {
    setPrivacy((current) => ({
      ...current,
      [id]: !(current[id] ?? false),
    }));
  }

  const profileContext = (
    <div className="flex flex-col gap-gutter-md">
    <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
      <h2 className="flex items-center gap-1.5 font-headline text-title-lg text-on-surface">
        <Icon name="lock" className="h-5 w-5 text-primary" />
        {messages.profile.privacy.title}
      </h2>
      <div className="mt-gutter-md">
        <PrivacyRows
          values={privacy}
          onToggle={togglePrivacy}
          idPrefix="desktop-privacy"
        />
      </div>
      <div className="mt-gutter-md flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-2.5 font-label text-label-lg text-on-surface motion-state-change hover:bg-surface-container"
        >
          {messages.profile.privacy.download}
        </button>
        <button
          type="button"
          className="font-label text-label-md text-error"
        >
          {messages.profile.privacy.delete}
        </button>
      </div>
    </section>
      <Link
        href="/portal/settings"
        className="flex items-center justify-between gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container"
      >
        {messages.profile.settingsLink}
        <Icon name="arrow-left" className="h-4 w-4 rotate-180" />
      </Link>
    </div>
  );

  return (
    <PortalShell
      context={profileContext}
      contextToggleLabel={messages.profile.contextToggle}
      searchPlaceholder={messages.profile.searchPlaceholder}
      action={{
        kind: "button",
        label: messages.profile.editAction,
        icon: "edit",
      }}
    >
      <div className="hidden flex-col gap-gutter-md lg:flex">
        <header>
          <h1 className="font-headline text-headline-lg text-on-surface">
            {messages.profile.title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            {messages.profile.subtitle}
          </p>
        </header>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
          <div className="flex items-start gap-gutter-md">
            <Image
              src={CURRENT_USER.avatar}
              alt=""
              width={72}
              height={72}
              sizes="72px"
              className="h-[72px] w-[72px] shrink-0 rounded-full border border-outline-variant object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {CURRENT_USER.name}
                </h2>
                <Icon
                  name="verified"
                  className="h-5 w-5 shrink-0 text-secondary"
                />
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-2.5 py-1 font-label text-label-sm text-on-secondary-container">
                  <Icon name="verified" className="h-3.5 w-3.5" />
                  {messages.profile.verifiedEmail}
                </span>
              </div>
              <p className="mt-1 font-body text-body-md text-on-surface-variant">
                {CURRENT_USER.program}
              </p>
            </div>
            <div className="shrink-0 rounded-lg border border-outline-variant bg-surface-container-low px-5 py-2 text-right">
              <p className="font-label text-label-sm text-on-surface-variant">
                {messages.profile.pointsLabel}
              </p>
              <p className="font-headline text-headline-md tabular-nums text-primary">
                {messages.profile.pointsValue}
              </p>
            </div>
          </div>
          <p className="mt-gutter-md font-body text-body-md text-on-surface">
            {CURRENT_USER.bio}
          </p>
          <ul className="m-0 mt-gutter-md flex list-none flex-wrap gap-1.5 p-0">
            {CURRENT_USER.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-surface-container px-2.5 py-1 font-label text-label-md text-on-surface-variant"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <div
            role="tablist"
            aria-label={messages.profile.tabs.label}
            className="flex items-center gap-1.5 border-b border-outline-variant pb-gutter-sm"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center justify-center rounded-full px-gutter-md py-1.5 font-label text-label-md motion-state-change ${
                    active
                      ? "bg-primary text-on-primary"
                      : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {tab.label}
                  {tab.id === "badges" ? ` (${PROFILE_BADGES.length})` : ""}
                  {tab.id === "activity"
                    ? ` (${PROFILE_ACTIVITIES.length})`
                    : ""}
                  {tab.id === "projects"
                    ? ` (${PROFILE_PROJECTS.length})`
                    : ""}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="pt-gutter-md">
            {activeTab === "badges" ? (
              <ul className="m-0 grid list-none grid-cols-3 gap-gutter-md p-0">
                {PROFILE_BADGES.map((badge) => (
                  <li
                    key={badge.id}
                    className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md"
                  >
                    <p className="font-label text-label-lg text-on-surface">
                      {badge.title}
                    </p>
                    <p className="mt-1 font-body text-label-sm text-on-surface-variant">
                      {badge.detail}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}

            {activeTab === "activity" ? (
              <ul className="m-0 flex list-none flex-col gap-gutter-sm p-0">
                {PROFILE_ACTIVITIES.map((activity) => (
                  <li
                    key={activity.id}
                    className="flex items-center justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
                  >
                    <span className="font-body text-body-md text-on-surface">
                      {activity.title}
                    </span>
                    <span className="shrink-0 font-mono text-mono-sm tabular-nums text-secondary">
                      {activity.points}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            {activeTab === "projects" ? (
              <ul className="m-0 flex list-none flex-col gap-gutter-sm p-0">
                {PROFILE_PROJECTS.map((project) => (
                  <li
                    key={project.id}
                    className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
                  >
                    <p className="font-label text-label-lg text-on-surface">
                      {project.title}
                    </p>
                    <p className="mt-0.5 font-body text-label-sm text-on-surface-variant">
                      {project.role}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      </div>

      <div className="flex flex-col gap-gutter-md lg:hidden">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h1 className="text-balance font-headline text-headline-md text-on-surface lg:text-headline-lg">
              {messages.profile.title}
            </h1>
            <p className="font-body text-label-md text-on-surface-variant lg:text-body-md">
              {messages.profile.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNotice(messages.profile.editUnavailable)}
            className="inline-flex shrink-0 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md py-1.5 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container"
          >
            <Icon name="edit" className="h-4 w-4" />
            {messages.profile.mobileEditAction}
          </button>
        </header>

        <div aria-live="polite" className="empty:hidden">
          {notice ? (
            <p
              role="status"
              className="rounded-md border border-outline-variant bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant"
            >
              {notice}
            </p>
          ) : null}
        </div>

        <section className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <Image
              src={CURRENT_USER.avatar}
              alt=""
              width={56}
              height={56}
              sizes="56px"
              className="h-14 w-14 shrink-0 rounded-full border border-outline-variant object-cover"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <h2 className="truncate font-headline text-title-lg text-on-surface">
                  {CURRENT_USER.name}
                </h2>
                <Icon
                  name="verified"
                  className="h-[18px] w-[18px] shrink-0 text-secondary"
                />
              </div>
              <p className="font-body text-label-md text-on-surface-variant">
                {messages.profile.verifiedEmail}
              </p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-secondary-container px-2.5 py-1 font-mono text-mono-sm tabular-nums text-on-secondary-container">
            <Icon name="award" className="h-[15px] w-[15px]" />
            {messages.profile.pointsMobile}
          </span>
          <p className="font-body text-body-md text-on-surface">
            {CURRENT_USER.bio}
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {CURRENT_USER.skills.slice(0, 3).map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-surface-container px-2.5 py-1 font-label text-label-md text-on-surface-variant"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-title-md text-on-surface">
              {messages.profile.badges.title}
            </h2>
            <span className="font-label text-label-md text-primary">
              {messages.profile.badges.count}
            </span>
          </div>
          <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
            {PROFILE_BADGES.map((badge) => (
              <li
                key={badge.id}
                className="flex items-center justify-between gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
              >
                <span className="font-label text-label-md text-on-surface">
                  {badge.title}
                </span>
                <span className="text-right font-body text-label-sm text-on-surface-variant">
                  {badge.detail}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="font-headline text-title-md text-on-surface">
            {messages.profile.tabs.activity}
          </h2>
          <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
            {PROFILE_ACTIVITIES.map((activity) => (
              <li
                key={activity.id}
                className="flex items-center justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
              >
                <span className="font-body text-body-md text-on-surface">
                  {activity.title}
                </span>
                <span className="shrink-0 font-mono text-mono-sm tabular-nums text-secondary">
                  {activity.points}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="font-headline text-title-md text-on-surface">
            {messages.profile.tabs.projects}
          </h2>
          <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-gutter-sm p-0">
            {PROFILE_PROJECTS.map((project) => (
              <li
                key={project.id}
                className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm"
              >
                <p className="font-label text-label-lg text-on-surface">
                  {project.title}
                </p>
                <p className="mt-0.5 font-body text-label-sm text-on-surface-variant">
                  {project.role}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
          <h2 className="flex items-center gap-1.5 font-headline text-title-md text-on-surface">
            <Icon name="lock" className="h-[18px] w-[18px] text-primary" />
            {messages.profile.privacy.title}
          </h2>
          <div className="mt-gutter-md">
            <PrivacyRows
              values={privacy}
              onToggle={togglePrivacy}
              idPrefix="mobile-privacy"
            />
          </div>
          <div className="mt-gutter-md flex items-center justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-md">
            <button
              type="button"
              className="rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-2 font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container"
            >
              {messages.profile.privacy.download}
            </button>
            <button
              type="button"
              className="font-label text-label-md text-error"
            >
              {messages.profile.privacy.delete}
            </button>
          </div>
        </section>

        <Link
          href="/portal/settings"
          className="flex items-center justify-between gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md font-label text-label-md text-on-surface"
        >
          {messages.profile.settingsLink}
          <Icon name="arrow-left" className="h-4 w-4 rotate-180" />
        </Link>
      </div>
    </PortalShell>
  );
}
