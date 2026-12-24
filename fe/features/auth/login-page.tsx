"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { VERIFY_VALUES } from "@/lib/data";
import messages from "@/messages/vi.json";

type AuthMode = "login" | "register";

const STATS = messages.auth.stats;
const FEATURE_TAGS = messages.auth.heroCard.tags;
const TRUST_ITEMS = messages.auth.trust;

export function LoginPage() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [notice, setNotice] = useState("");
  const text = messages.auth;

  function showSsoNotice() {
    setNotice(text.ssoUnavailable);
  }

  const tabClass = (active: boolean) =>
    `rounded-sm px-2 py-2 font-label text-label-md motion-state-change lg:px-3 lg:text-label-lg ${
      active
        ? "bg-surface-container-lowest text-on-surface shadow-sm"
        : "text-on-surface-variant hover:text-on-surface"
    }`;

  return (
    <div className="grid min-h-screen grid-cols-1 bg-surface text-on-surface lg:grid-cols-12">
      <aside className="hidden flex-col justify-between gap-gutter-xl bg-primary p-section text-on-primary lg:col-span-5 lg:flex">
        <div className="flex items-center justify-between gap-gutter-md">
          <Link href="/" className="flex items-center gap-gutter-sm">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-on-primary/20 bg-primary-container text-on-primary-container">
              <Icon name="school" className="h-[22px] w-[22px]" />
            </span>
            <span className="flex flex-col">
              <span className="font-headline text-title-lg leading-tight text-on-primary">
                {messages.brand.name}
              </span>
              <span className="font-label text-label-sm text-on-primary/80">
                {text.brandSubtitle}
              </span>
            </span>
          </Link>
          <span className="inline-flex items-center rounded-full bg-secondary-container px-3 py-1 font-mono text-mono-sm font-semibold text-on-secondary-container">
            {text.ssoBadge}
          </span>
        </div>

        <div className="my-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="text-balance font-headline text-display-md leading-tight text-on-primary">
              {text.heroTitleLine1}
              <br />
              {text.heroTitleLine2}
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-md text-on-primary/85">
              {text.heroDescription}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md rounded-xl bg-surface-container-lowest p-gutter-lg text-on-surface">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="inline-flex items-center rounded-full bg-secondary-container px-2.5 py-0.5 font-mono text-mono-sm font-semibold text-on-secondary-container">
                {text.heroCard.badge}
              </span>
              <span className="font-label text-label-md tabular-nums text-secondary">
                {text.heroCard.metric}
              </span>
            </div>
            <p className="text-pretty font-headline text-title-md text-on-surface">
              {text.heroCard.title}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {FEATURE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-surface-container px-3 py-1 font-label text-label-sm text-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col gap-gutter-xs rounded-xl border border-on-primary/15 bg-primary-container p-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span className="font-headline text-headline-lg tabular-nums text-on-primary-container">
                    {stat.value}
                  </span>
                  <span className="font-label text-label-sm text-secondary-container">
                    {stat.note}
                  </span>
                </div>
                <span className="font-body text-body-md text-on-primary-container/85">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-sm text-on-primary/80">
          {TRUST_ITEMS.map((item, index) => (
            <span key={item} className="inline-flex items-center gap-gutter-md">
              {index > 0 ? <span aria-hidden="true">•</span> : null}
              <span className="inline-flex items-center gap-1">
                <Icon name="check" className="h-4 w-4" />
                <span>{item}</span>
              </span>
            </span>
          ))}
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:col-span-7">
        <header className="flex flex-col gap-gutter-md bg-primary px-gutter-md py-gutter-lg text-on-primary lg:hidden">
          <div className="flex items-center justify-between gap-gutter-sm">
            <Link href="/" className="flex items-center gap-gutter-sm">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-on-primary/20 bg-primary-container text-on-primary-container">
                <Icon name="school" className="h-5 w-5" />
              </span>
              <span className="flex flex-col">
                <span className="font-headline text-title-lg leading-tight text-on-primary">
                  {messages.brand.name}
                </span>
                <span className="font-label text-label-sm text-on-primary/80">
                  {text.brandSubtitle}
                </span>
              </span>
            </Link>
            <span className="inline-flex items-center rounded-full bg-secondary-container px-2.5 py-0.5 font-mono text-mono-sm font-semibold text-on-secondary-container">
              {text.ssoBadge}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="text-balance font-headline text-headline-md text-on-primary">
              {text.heroTitleLine1} {text.heroTitleLine2}
            </h1>
            <div className="flex items-center gap-gutter-md font-label text-label-sm tabular-nums text-on-primary/85">
              <span>{STATS[0].mobile}</span>
              <span aria-hidden="true">•</span>
              <span>{STATS[1].mobile}</span>
            </div>
          </div>
        </header>

        <main className="flex flex-1 flex-col justify-center px-gutter-md py-gutter-lg lg:items-center lg:p-section">
          <section
            aria-labelledby="login-title"
            className="mx-auto flex w-full max-w-md flex-col gap-gutter-md rounded-2xl border border-outline-variant bg-surface-container-lowest p-gutter-lg shadow-sm lg:gap-gutter-lg lg:p-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="inline-flex items-center gap-1 self-start rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm text-on-secondary-container">
                <Icon name="check-circle" className="h-3.5 w-3.5" />
                <span>{text.verificationPill}</span>
              </span>
              <h2
                id="login-title"
                className="mt-1 font-headline text-headline-md text-on-surface lg:text-headline-lg"
              >
                {text.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant lg:hidden">
                {text.mobileDescription}
              </p>
              <p className="hidden font-body text-body-md text-on-surface-variant lg:block">
                {text.description}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={text.tabsLabel}
              className="grid grid-cols-2 gap-1 rounded-md bg-surface-container p-1"
            >
              <button
                id="tab-login"
                role="tab"
                type="button"
                aria-selected={mode === "login"}
                onClick={() => {
                  setMode("login");
                  setNotice("");
                }}
                className={tabClass(mode === "login")}
              >
                {text.tabLogin}
              </button>
              <button
                id="tab-register"
                role="tab"
                type="button"
                aria-selected={mode === "register"}
                onClick={() => {
                  setMode("register");
                  setNotice("");
                }}
                className={tabClass(mode === "register")}
              >
                {text.tabRegister}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={showSsoNotice}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-outline-variant bg-surface-container-lowest px-2 py-2.5 font-label text-label-sm text-on-surface motion-state-change hover:bg-surface-container lg:gap-2 lg:px-3 lg:text-label-md"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4"
                >
                  <rect x="1" y="1" width="6.5" height="6.5" fill="#F25022" />
                  <rect x="8.5" y="1" width="6.5" height="6.5" fill="#7FBA00" />
                  <rect x="1" y="8.5" width="6.5" height="6.5" fill="#00A4EF" />
                  <rect x="8.5" y="8.5" width="6.5" height="6.5" fill="#FFB900" />
                </svg>
                <span className="lg:hidden">{text.ssoMicrosoftMobile}</span>
                <span className="hidden lg:inline">{text.ssoMicrosoft}</span>
              </button>
              <button
                type="button"
                onClick={showSsoNotice}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-outline-variant bg-surface-container-lowest px-2 py-2.5 font-label text-label-sm text-on-surface motion-state-change hover:bg-surface-container lg:gap-2 lg:px-3 lg:text-label-md"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4"
                >
                  <path
                    d="M15.36 8.18c0-.54-.05-1.06-.14-1.56H8v2.95h4.12a3.52 3.52 0 0 1-1.53 2.31v1.92h2.48c1.45-1.34 2.29-3.31 2.29-5.62Z"
                    fill="#4285F4"
                  />
                  <path
                    d="M8 15.67c2.07 0 3.81-.69 5.08-1.87l-2.48-1.92c-.69.46-1.57.73-2.6.73-2 0-3.69-1.35-4.3-3.17H1.14v1.98A7.66 7.66 0 0 0 8 15.67Z"
                    fill="#34A853"
                  />
                  <path
                    d="M3.7 9.44a4.6 4.6 0 0 1 0-2.88V4.58H1.14a7.66 7.66 0 0 0 0 6.84l2.56-1.98Z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M8 3.39c1.13 0 2.14.39 2.94 1.15l2.2-2.2C11.8 1.1 10.07.33 8 .33A7.66 7.66 0 0 0 1.14 4.58l2.56 1.98c.61-1.82 2.3-3.17 4.3-3.17Z"
                    fill="#EA4335"
                  />
                </svg>
                <span>{text.ssoGoogle}</span>
              </button>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <span className="h-px flex-1 bg-outline-variant" />
              <span className="font-label text-label-sm tracking-wider text-on-surface-variant">
                {text.divider}
              </span>
              <span className="h-px flex-1 bg-outline-variant" />
            </div>

            <form
              className="flex flex-col gap-gutter-md"
              onSubmit={(event) => {
                event.preventDefault();
                setNotice(
                  mode === "login"
                    ? text.loginUnavailable
                    : text.registerUnavailable,
                );
              }}
            >
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="student-email"
                  className="font-label text-label-md text-on-surface"
                >
                  {text.email}
                </label>
                <div className="relative flex items-center">
                  <Icon
                    name="mail"
                    className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-on-surface-variant"
                  />
                  <input
                    id="student-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    defaultValue={VERIFY_VALUES.email}
                    placeholder={text.emailPlaceholder}
                    required
                    className="w-full rounded-md border-2 border-primary bg-surface-container-lowest py-2.5 pl-10 pr-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant motion-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="student-password"
                  className="font-label text-label-md text-on-surface"
                >
                  {text.password}
                </label>
                <div className="relative flex items-center">
                  <Icon
                    name="lock"
                    className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-on-surface-variant"
                  />
                  <input
                    id="student-password"
                    name="password"
                    type={passwordVisible ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    className="w-full rounded-md border border-outline-variant bg-surface-container py-2.5 pl-10 pr-10 font-body text-body-md text-on-surface motion-state-change focus:border-primary focus:bg-surface-container-lowest focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    aria-label={
                      passwordVisible ? text.hidePassword : text.showPassword
                    }
                    aria-pressed={passwordVisible}
                    onClick={() => setPasswordVisible((visible) => !visible)}
                    className="absolute right-3 z-10 inline-flex items-center justify-center rounded-sm text-on-surface-variant hover:text-on-surface"
                  >
                    <Icon
                      name={passwordVisible ? "eye-off" : "eye"}
                      className="h-[18px] w-[18px]"
                    />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm">
                <label
                  htmlFor="remember-login"
                  className="inline-flex cursor-pointer items-center gap-1.5 lg:gap-2"
                >
                  <input
                    id="remember-login"
                    name="remember"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded-sm border-outline-variant accent-primary"
                  />
                  <span className="font-body text-label-md text-on-surface-variant lg:text-body-md">
                    <span className="lg:hidden">{text.rememberMobile}</span>
                    <span className="hidden lg:inline">{text.remember}</span>
                  </span>
                </label>
                <Link
                  href="/login/forgot-password"
                  className="rounded-sm font-label text-label-md text-primary hover:underline"
                >
                  {text.forgotPassword}
                </Link>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>
                  {mode === "login" ? text.submitLogin : text.submitRegister}
                </span>
                <Icon name="arrow-forward" className="h-[18px] w-[18px]" />
              </button>
            </form>

            <div aria-live="polite" className="empty:hidden">
              {notice ? (
                <p
                  role="status"
                  className="rounded-md bg-surface-container px-gutter-sm py-gutter-xs text-center font-body text-label-md text-on-surface-variant"
                >
                  {notice}
                </p>
              ) : null}
            </div>

            <p className="text-center font-body text-label-md text-on-surface-variant lg:text-body-md">
              {text.activationPrompt}{" "}
              <Link
                href="/verify"
                className="rounded-sm font-label text-label-md text-secondary hover:underline lg:text-label-lg"
              >
                {text.activationAction}
              </Link>
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
