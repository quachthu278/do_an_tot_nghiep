"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Icon } from "@/components/ui/icon";
import { CURRENT_USER, VERIFY_VALUES } from "@/lib/data";
import messages from "@/messages/vi.json";

export function VerifyStudentCardPage() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(messages.verify.unavailable);
  }

  const noticeBanner = notice ? (
    <p
      role="status"
      className="rounded-md border border-outline-variant bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant"
    >
      {notice}
    </p>
  ) : null;

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <header className="border-b border-outline-variant bg-surface-container-lowest">
        <div className="hidden h-16 items-center justify-between px-gutter-xl lg:flex">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-on-primary">
              <Icon name="school" className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg leading-none text-on-surface">
                {messages.brand.name}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                {messages.verify.brandLabel}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <Link
              href="/login"
              className="inline-flex items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-2 font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container"
            >
              <Icon name="arrow-left" className="h-[18px] w-[18px]" />
              {messages.verify.back}
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm lg:hidden">
          <div className="flex items-center gap-gutter-sm">
            <Link
              href="/login"
              aria-label={messages.verify.back}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-on-surface"
            >
              <Icon name="arrow-left" className="h-5 w-5" />
            </Link>
            <h1 className="font-headline text-title-lg text-on-surface">
              {messages.verify.mobileTitle}
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-gutter-md px-gutter-md py-gutter-md lg:gap-gutter-lg lg:px-gutter-xl lg:py-section">
        <div className="flex flex-col gap-gutter-md lg:hidden">
          <div className="flex items-center justify-between gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-sm">
            <span className="font-label text-label-md text-primary">
              {messages.verify.stepMobile}
            </span>
            <span className="font-label text-label-md text-secondary">
              {messages.verify.autoTimeShort}
            </span>
          </div>

          <ol
            aria-label={messages.verify.stepsLabel}
            className="m-0 flex list-none flex-col gap-gutter-xs p-0"
          >
            {messages.verify.steps.map((step, index) => {
              const state =
                index === 0 ? "done" : index === 1 ? "active" : "todo";

              return (
                <li
                  key={step}
                  className={`flex items-center gap-gutter-sm rounded-md border px-gutter-sm py-2 ${
                    state === "active"
                      ? "border-primary bg-surface-container-lowest"
                      : "border-outline-variant bg-surface-container-lowest"
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-label text-label-sm ${
                      state === "done"
                        ? "bg-secondary-container text-on-secondary-container"
                        : state === "active"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    {state === "done" ? (
                      <Icon name="verified" className="h-3.5 w-3.5" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span
                    className={`font-label text-label-md ${
                      state === "todo"
                        ? "text-on-surface-variant"
                        : "text-on-surface"
                    }`}
                  >
                    {step}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="flex items-center gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
            <Image
              src={CURRENT_USER.avatar}
              alt=""
              width={44}
              height={44}
              sizes="44px"
              className="h-11 w-11 shrink-0 rounded-full border border-outline-variant object-cover"
            />
            <div className="min-w-0">
              <p className="font-headline text-title-md text-on-surface">
                {CURRENT_USER.name}
              </p>
              <p className="font-body text-label-md text-on-surface-variant">
                {VERIFY_VALUES.studentId} • {CURRENT_USER.mobileProgram}
              </p>
            </div>
          </div>

          <section className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                {messages.verify.mobile.title}
              </h2>
              <p className="mt-1 font-body text-body-md text-on-surface-variant">
                {messages.verify.mobile.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="verify-school-mobile"
                  className="font-label text-label-md text-on-surface"
                >
                  {messages.verify.fields.school}
                </label>
                <input
                  id="verify-school-mobile"
                  name="school-mobile"
                  type="text"
                  defaultValue={VERIFY_VALUES.school}
                  readOnly
                  className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="verify-student-id-mobile"
                  className="font-label text-label-md text-on-surface"
                >
                  {messages.verify.fields.studentId}
                </label>
                <input
                  id="verify-student-id-mobile"
                  name="studentId-mobile"
                  type="text"
                  defaultValue={VERIFY_VALUES.studentId}
                  readOnly
                  className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="verify-program-mobile"
                  className="font-label text-label-md text-on-surface"
                >
                  {messages.verify.fields.program}
                </label>
                <input
                  id="verify-program-mobile"
                  name="program-mobile"
                  type="text"
                  defaultValue={VERIFY_VALUES.program}
                  readOnly
                  className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="verify-email-mobile"
                  className="font-label text-label-md text-on-surface"
                >
                  {messages.verify.fields.email}
                </label>
                <input
                  id="verify-email-mobile"
                  name="email-mobile"
                  type="email"
                  defaultValue={VERIFY_VALUES.email}
                  readOnly
                  className="rounded-md border border-outline-variant bg-surface-container px-3 py-2 font-body text-body-md text-on-surface-variant"
                />
              </div>
            </div>

            <label
              htmlFor="verify-card-mobile"
              className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-outline-variant bg-surface-container-low px-gutter-md py-6 text-center"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary">
                <Icon name="camera" className="h-6 w-6" />
              </span>
              <span className="font-label text-label-lg text-on-surface">
                {messages.verify.mobile.capture}
              </span>
              <span className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-md py-1.5 font-label text-label-sm text-on-surface">
                {messages.verify.mobile.library}
              </span>
              <input
                id="verify-card-mobile"
                name="card-image-mobile"
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
              />
            </label>

            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {messages.verify.mobile.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-body text-body-md text-on-surface"
                >
                  <Icon
                    name="check-circle"
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-success"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setNotice(messages.verify.unavailable)}
              className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
            >
              {messages.verify.mobile.submit}
            </button>

            <div aria-live="polite" className="empty:hidden">
              {noticeBanner}
            </div>

            <p className="flex items-start gap-1.5 font-body text-label-sm text-on-surface-variant">
              <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0" />
              {messages.verify.mobile.privacy}
            </p>
          </section>

          <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-label text-label-md text-on-surface-variant">
                {messages.verify.preview.title}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-2 py-0.5 font-label text-label-sm text-on-secondary-container">
                <Icon name="verified" className="h-3.5 w-3.5" />
                {messages.verify.preview.badge}
              </span>
            </div>
            <div className="mt-gutter-sm flex items-center gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md">
              <Image
                src={CURRENT_USER.avatar}
                alt=""
                width={56}
                height={56}
                sizes="56px"
                className="h-14 w-14 shrink-0 rounded-full border border-outline-variant object-cover"
              />
              <div className="min-w-0">
                <p className="flex items-center gap-1 font-headline text-title-md text-on-surface">
                  {CURRENT_USER.name}
                  <Icon
                    name="verified"
                    className="h-4 w-4 shrink-0 text-secondary"
                  />
                </p>
                <p className="font-mono text-mono-sm text-on-surface-variant">
                  {messages.verify.preview.studentIdLabel} {VERIFY_VALUES.studentId}
                </p>
                <p className="font-body text-label-md text-on-surface-variant">
                  {messages.verify.preview.programPrefix} {CURRENT_USER.mobileProgram}
                </p>
              </div>
            </div>
            <h3 className="mt-gutter-md font-label text-label-lg text-on-surface">
              {messages.verify.preview.rightsTitle}
            </h3>
            <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-1.5 p-0">
              {messages.verify.preview.rights.map((right) => (
                <li
                  key={right}
                  className="flex items-start gap-1.5 font-body text-body-md text-on-surface-variant"
                >
                  <Icon
                    name="check-circle"
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                  />
                  <span>{right}</span>
                </li>
              ))}
            </ul>
            <p className="mt-gutter-sm flex items-start gap-gutter-sm font-body text-label-md text-on-surface-variant">
              <Icon
                name="lock"
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              />
              <span>{messages.verify.preview.privacy}</span>
            </p>
          </section>
        </div>

        <div className="hidden flex-col gap-gutter-lg lg:flex">
          <ol
            aria-label={messages.verify.stepsLabel}
            className="m-0 grid list-none grid-cols-3 gap-gutter-md p-0"
          >
            {messages.verify.steps.map((step, index) => {
              const state =
                index === 0 ? "done" : index === 1 ? "active" : "todo";

              return (
                <li
                  key={step}
                  className={`flex items-center gap-gutter-sm rounded-md border px-gutter-md py-3 ${
                    state === "active"
                      ? "border-primary bg-surface-container-lowest"
                      : "border-outline-variant bg-surface-container-lowest"
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-label text-label-md ${
                      state === "done"
                        ? "bg-secondary-container text-on-secondary-container"
                        : state === "active"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    {state === "done" ? (
                      <Icon name="verified" className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span
                    className={`font-label text-label-lg ${
                      state === "todo"
                        ? "text-on-surface-variant"
                        : "text-on-surface"
                    }`}
                  >
                    {step}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="grid grid-cols-1 gap-gutter-lg xl:grid-cols-[minmax(0,1fr)_340px]">
            <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
              <h2 className="font-headline text-headline-lg text-on-surface">
                {messages.verify.title}
              </h2>
              <p className="mt-1 font-body text-body-md text-on-surface-variant">
                {messages.verify.description}
              </p>

              <form
                className="mt-gutter-md flex flex-col gap-gutter-md"
                onSubmit={handleSubmit}
              >
                <div className="grid grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="verify-school"
                      className="font-label text-label-md text-on-surface"
                    >
                      {messages.verify.fields.school}
                    </label>
                    <input
                      id="verify-school"
                      name="school"
                      type="text"
                      defaultValue={VERIFY_VALUES.school}
                      readOnly
                      className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="verify-student-id"
                      className="font-label text-label-md text-on-surface"
                    >
                      {messages.verify.fields.studentId}
                    </label>
                    <input
                      id="verify-student-id"
                      name="studentId"
                      type="text"
                      defaultValue={VERIFY_VALUES.studentId}
                      readOnly
                      className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="verify-program"
                      className="font-label text-label-md text-on-surface"
                    >
                      {messages.verify.fields.program}
                    </label>
                    <input
                      id="verify-program"
                      name="program"
                      type="text"
                      defaultValue={VERIFY_VALUES.program}
                      readOnly
                      className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="verify-email"
                      className="font-label text-label-md text-on-surface"
                    >
                      {messages.verify.fields.email}
                    </label>
                    <input
                      id="verify-email"
                      name="email"
                      type="email"
                      defaultValue={VERIFY_VALUES.email}
                      readOnly
                      className="rounded-md border border-outline-variant bg-surface-container px-3 py-2 font-body text-body-md text-on-surface-variant"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {messages.verify.fields.cardImage}
                  </span>
                  <label
                    htmlFor="verify-card-desktop"
                    className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-outline-variant bg-surface-container-low px-gutter-md py-6 text-center"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-primary">
                      <Icon name="cloud-upload" className="h-5 w-5" />
                    </span>
                    <span className="font-label text-label-lg text-on-surface">
                      {messages.verify.upload.desktopTitle}
                    </span>
                    <span className="font-body text-label-sm text-on-surface-variant">
                      {messages.verify.upload.desktopHint}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-md py-1.5 font-label text-label-sm text-on-surface">
                      {messages.verify.upload.choose}
                    </span>
                    <input
                      id="verify-card-desktop"
                      name="card-image"
                      type="file"
                      accept="image/png,image/jpeg"
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-between gap-gutter-sm">
                  <p className="font-body text-label-md text-on-surface-variant">
                    {messages.verify.autoTime}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
                  >
                    {messages.verify.submit}
                  </button>
                </div>

                <div aria-live="polite" className="empty:hidden">
                  {noticeBanner}
                </div>
              </form>
            </section>

            <aside className="flex flex-col gap-gutter-md">
              <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-label text-label-md text-on-surface-variant">
                    {messages.verify.preview.title}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary-container px-2 py-0.5 font-label text-label-sm text-on-secondary-container">
                    <Icon name="verified" className="h-3.5 w-3.5" />
                    {messages.verify.preview.badge}
                  </span>
                </div>

                <div className="mt-gutter-md flex items-center gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md">
                  <Image
                    src={CURRENT_USER.avatar}
                    alt=""
                    width={56}
                    height={56}
                    sizes="56px"
                    className="h-14 w-14 shrink-0 rounded-full border border-outline-variant object-cover"
                  />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 font-headline text-title-md text-on-surface">
                      {CURRENT_USER.name}
                      <Icon
                        name="verified"
                        className="h-4 w-4 shrink-0 text-secondary"
                      />
                    </p>
                    <p className="font-mono text-mono-sm text-on-surface-variant">
                      {messages.verify.preview.studentIdLabel} {VERIFY_VALUES.studentId}
                    </p>
                    <p className="font-body text-label-md text-on-surface-variant">
                      {messages.verify.preview.programPrefix} {CURRENT_USER.mobileProgram}
                    </p>
                  </div>
                </div>

                <h3 className="mt-gutter-md font-label text-label-lg text-on-surface">
                  {messages.verify.preview.rightsTitle}
                </h3>
                <ul className="m-0 mt-gutter-sm flex list-none flex-col gap-1.5 p-0">
                  {messages.verify.preview.rights.map((right) => (
                    <li
                      key={right}
                      className="flex items-start gap-1.5 font-body text-body-md text-on-surface-variant"
                    >
                      <Icon
                        name="check-circle"
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      />
                      <span>{right}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="flex items-start gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md font-body text-label-md text-on-surface-variant">
                <Icon
                  name="lock"
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                />
                <span>{messages.verify.preview.privacy}</span>
              </p>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
