"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Icon } from "@/components/ui/icon";
import {
  ACCOUNT_NOTIFICATION_SETTINGS,
  ACCOUNT_PRIVACY_SETTINGS,
  ACCOUNT_SESSION,
  CURRENT_USER,
  VERIFY_VALUES,
} from "@/lib/data";
import messages from "@/messages/vi.json";

function SettingRow({
  itemId,
  title,
  description,
  checked,
  onToggle,
  divider,
}: Readonly<{
  itemId: string;
  title: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
  divider: boolean;
}>) {
  const labelId = `setting-${itemId}-label`;

  return (
    <div
      className={`flex items-center justify-between gap-gutter-sm lg:gap-gutter-md ${
        divider ? "border-t border-outline-variant pt-gutter-sm lg:pt-gutter-md" : ""
      }`}
    >
      <div className="min-w-0">
        <p id={labelId} className="font-label text-label-lg text-on-surface">
          {title}
        </p>
        <p className="mt-0.5 font-body text-body-md text-on-surface-variant">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border motion-state-change ${
          checked
            ? "border-primary bg-primary"
            : "border-outline-variant bg-outline-variant"
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block h-5 w-5 rounded-full motion-state-change ${
            checked
              ? "translate-x-5 bg-on-primary"
              : "translate-x-0.5 bg-surface-container-lowest"
          }`}
        />
      </button>
    </div>
  );
}

export function AccountSettingsPage() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};

    for (const item of [
      ...ACCOUNT_PRIVACY_SETTINGS,
      ...ACCOUNT_NOTIFICATION_SETTINGS,
    ]) {
      initial[item.id] = item.defaultChecked;
    }

    return initial;
  });
  const [notice, setNotice] = useState("");
  const text = messages.accountSettings;

  function toggleSetting(id: string) {
    setToggles((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <header className="sticky top-0 z-20 border-b border-outline-variant bg-surface-container-lowest">
        <div className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm lg:px-gutter-xl">
          <div className="flex min-w-0 items-center gap-gutter-xs lg:gap-gutter-sm">
            <Link
              href="/portal/profile"
              aria-label={text.backMobile}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1 rounded-md text-on-surface motion-state-change hover:bg-surface-container lg:h-auto lg:w-auto lg:border lg:border-outline-variant lg:bg-surface-container-lowest lg:px-gutter-sm lg:py-1.5 lg:font-label lg:text-label-md"
            >
              <Icon name="arrow-left" className="h-5 w-5 lg:h-[18px] lg:w-[18px]" />
              <span className="hidden lg:inline">{text.back}</span>
            </Link>
            <h1 className="text-balance font-headline text-title-lg text-on-surface">
              {text.title}
            </h1>
          </div>
          <ThemeToggle className="shrink-0" />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-gutter-md px-gutter-md py-gutter-md lg:gap-gutter-lg lg:px-gutter-xl lg:py-gutter-xl">
        <section className="flex items-center justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:p-gutter-lg">
          <div className="flex min-w-0 items-center gap-gutter-sm lg:gap-gutter-md">
            <Image
              src={CURRENT_USER.avatar}
              alt=""
              width={48}
              height={48}
              sizes="48px"
              className="h-11 w-11 shrink-0 rounded-full border border-outline-variant object-cover lg:h-12 lg:w-12"
            />
            <div className="min-w-0">
              <h2 className="truncate font-headline text-title-md text-on-surface lg:text-title-lg">
                {CURRENT_USER.name}
              </h2>
              <p className="truncate font-mono text-mono-sm text-on-surface-variant">
                {text.identity.emailMeta.replace(
                  "{email}",
                  VERIFY_VALUES.email,
                )}
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 rounded-full bg-secondary-container px-2.5 py-0.5 font-label text-label-sm text-on-secondary-container">
            {text.identity.activeBadge}
          </span>
        </section>

        {notice ? (
          <p
            role="status"
            className="rounded-md border border-outline-variant bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant"
          >
            {notice}
          </p>
        ) : null}

        <section className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:gap-gutter-md lg:p-gutter-lg">
          <div className="flex items-center gap-gutter-xs lg:gap-gutter-sm">
            <span className="inline-flex shrink-0 items-center justify-center text-primary lg:h-9 lg:w-9 lg:rounded-md lg:bg-surface-container">
              <Icon name="shield-check" className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
            </span>
            <h2 className="font-headline text-title-md text-on-surface">
              {text.privacy.title}
            </h2>
          </div>
          {ACCOUNT_PRIVACY_SETTINGS.map((item, index) => {
            const copy = text.privacy.items[item.id];

            return (
              <SettingRow
                key={item.id}
                itemId={item.id}
                title={copy.title}
                description={copy.description}
                checked={toggles[item.id]}
                onToggle={() => toggleSetting(item.id)}
                divider={index > 0}
              />
            );
          })}
        </section>

        <section className="flex flex-col gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:gap-gutter-md lg:p-gutter-lg">
          <div className="flex items-center gap-gutter-xs lg:gap-gutter-sm">
            <span className="inline-flex shrink-0 items-center justify-center text-secondary lg:h-9 lg:w-9 lg:rounded-md lg:bg-secondary-container lg:text-on-secondary-container">
              <Icon name="bell" className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
            </span>
            <h2 className="font-headline text-title-md text-on-surface">
              {text.notifications.title}
            </h2>
          </div>
          {ACCOUNT_NOTIFICATION_SETTINGS.map((item) => {
            const copy = text.notifications.items[item.id];

            return (
              <SettingRow
                key={item.id}
                itemId={item.id}
                title={copy.title}
                description={copy.description}
                checked={toggles[item.id]}
                onToggle={() => toggleSetting(item.id)}
                divider={false}
              />
            );
          })}
        </section>

        <section className="flex items-center justify-between gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:justify-between lg:gap-gutter-md lg:p-gutter-lg">
          <div className="flex min-w-0 items-center gap-gutter-xs lg:gap-gutter-sm">
            <span className="inline-flex shrink-0 items-center justify-center text-primary lg:h-9 lg:w-9 lg:rounded-md lg:bg-surface-container">
              <Icon name="monitor" className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-label text-label-md text-on-surface lg:font-headline lg:text-title-md">
                {text.session.title}
              </h2>
              <p className="font-body text-label-sm text-on-surface-variant lg:text-body-md">
                {ACCOUNT_SESSION}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setNotice(text.changePasswordUnavailable)}
            className="shrink-0 rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-sm py-1.5 font-label text-label-sm text-on-surface motion-state-change hover:bg-surface-container lg:px-gutter-md lg:py-2 lg:text-label-md"
          >
            {text.session.changePassword}
          </button>
        </section>

        <section className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:flex-row lg:items-center lg:justify-between lg:p-gutter-lg">
          <div>
            <h2 className="font-headline text-title-md text-error">
              {text.logout.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {text.logout.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNotice(text.logoutUnavailable)}
            className="inline-flex w-full shrink-0 items-center justify-center gap-gutter-sm rounded-full bg-error px-gutter-lg py-2.5 font-label text-label-lg text-on-error motion-state-change hover:opacity-90 lg:w-auto"
          >
            {text.logout.action}
          </button>
        </section>
      </main>
    </div>
  );
}
