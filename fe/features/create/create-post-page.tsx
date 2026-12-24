"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Icon, type IconName } from "@/components/ui/icon";
import messages from "@/messages/vi.json";

type CreateType = "post" | "market" | "group";

const TYPES: readonly { id: CreateType; icon: IconName }[] = [
  { id: "post", icon: "edit-square" },
  { id: "market", icon: "storefront" },
  { id: "group", icon: "user-plus" },
];

export function CreatePostPage() {
  const [contentType, setContentType] = useState<CreateType>("post");
  const [notice, setNotice] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <header className="sticky top-0 z-20 border-b border-outline-variant bg-surface-container-lowest">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm lg:hidden">
          <div className="flex min-w-0 items-center gap-gutter-sm">
            <Link
              href="/portal/feed"
              aria-label={messages.create.backToPortal}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-on-surface"
            >
              <Icon name="arrow-left" className="h-5 w-5" />
            </Link>
            <h1 className="truncate font-headline text-title-lg text-on-surface">
              {messages.create.title}
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-gutter-xs">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setNotice(messages.create.submitted)}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md py-1.5 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container"
            >
              {messages.create.submit}
            </button>
          </div>
        </div>

        <div className="hidden h-16 items-center justify-between gap-gutter-md px-gutter-xl lg:flex">
          <div className="flex items-center gap-gutter-md">
            <Link
              href="/portal/feed"
              aria-label={messages.create.backToPortal}
              className="inline-flex items-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-md py-2 font-label text-label-md text-on-surface motion-state-change hover:bg-surface-container"
            >
              <Icon name="arrow-left" className="h-[18px] w-[18px]" />
              {messages.create.back}
            </Link>
            <h1 className="font-headline text-headline-md text-on-surface">
              {messages.create.title}
            </h1>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setNotice(messages.create.draftSaved)}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-2.5 font-label text-label-lg text-on-surface motion-state-change hover:bg-surface-container"
            >
              {messages.create.saveDraft}
            </button>
            <button
              type="submit"
              form="create-content-form"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
            >
              {messages.create.submit}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-gutter-md px-gutter-md py-gutter-md lg:py-gutter-xl">
        <div
          role="group"
          aria-label={messages.create.stepType}
          className="flex flex-col gap-gutter-sm lg:hidden"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {TYPES.map((type) => {
              const active = contentType === type.id;

              return (
                <button
                  key={type.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setContentType(type.id)}
                  className={`rounded-full px-gutter-md py-1.5 font-label text-label-md motion-state-change ${
                    active
                      ? "bg-primary text-on-primary"
                      : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant"
                  }`}
                >
                  {messages.create.types[type.id].title}
                </button>
              );
            })}
          </div>
          <p className="font-body text-body-md text-on-surface-variant">
            {messages.create.types[contentType].description}
          </p>
        </div>

        <section className="hidden rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg lg:block">
          <h2 className="font-headline text-title-lg text-on-surface">
            {messages.create.stepType}
          </h2>
          <div className="mt-gutter-md grid grid-cols-3 gap-gutter-md">
            {TYPES.map((type) => {
              const active = contentType === type.id;

              return (
                <button
                  key={type.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setContentType(type.id)}
                  className={`flex flex-col items-start gap-gutter-sm rounded-md border p-gutter-md text-left motion-state-change ${
                    active
                      ? "border-primary bg-surface-container-low"
                      : "border-outline-variant bg-surface-container-lowest hover:bg-surface-container"
                  }`}
                >
                  <Icon
                    name={type.icon}
                    className={`h-6 w-6 ${
                      active ? "text-primary" : "text-secondary"
                    }`}
                  />
                  <span className="font-label text-label-lg text-on-surface">
                    {messages.create.types[type.id].title}
                  </span>
                  <span className="font-body text-label-md text-on-surface-variant">
                    {messages.create.types[type.id].description}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:p-gutter-lg">
          <h2 className="hidden font-headline text-title-lg text-on-surface lg:block">
            {messages.create.stepDetail}
          </h2>
          <form
            id="create-content-form"
            className="flex flex-col gap-gutter-md lg:mt-gutter-md"
            onSubmit={(event) => {
              event.preventDefault();
              setNotice(messages.create.submitted);
            }}
          >
            <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="create-course"
                  className="font-label text-label-md text-on-surface"
                >
                  {messages.create.fields.course}
                </label>
                <select
                  id="create-course"
                  name="course"
                  className="rounded-md border border-outline-variant bg-surface-container px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface-container-lowest focus:outline-none"
                >
                  {messages.create.courses.map((course) => (
                    <option key={course}>{course}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="create-category"
                  className="font-label text-label-md text-on-surface"
                >
                  {messages.create.fields.category}
                </label>
                <select
                  id="create-category"
                  name="category"
                  className="rounded-md border border-outline-variant bg-surface-container px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:bg-surface-container-lowest focus:outline-none"
                >
                  {messages.create.categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="create-title"
                className="font-label text-label-md text-on-surface"
              >
                {messages.create.fields.title}
              </label>
              <input
                id="create-title"
                name="title"
                type="text"
                placeholder={messages.create.fields.titlePlaceholder}
                className="w-full rounded-md border border-outline-variant bg-surface-container px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface-container-lowest focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="create-body"
                className="font-label text-label-md text-on-surface"
              >
                {messages.create.fields.body}
              </label>
              <textarea
                id="create-body"
                name="body"
                rows={5}
                placeholder={messages.create.fields.bodyPlaceholder}
                className="w-full resize-y rounded-md border border-outline-variant bg-surface-container px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:bg-surface-container-lowest focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <button
              type="button"
              className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-outline-variant bg-surface-container-low px-gutter-md py-6 text-center motion-state-change hover:border-primary"
            >
              <Icon name="cloud-upload" className="h-8 w-8 text-primary" />
              <span className="font-label text-label-lg text-on-surface">
                {messages.create.upload.title}
              </span>
              <span className="font-body text-label-md text-on-surface-variant">
                {messages.create.upload.hint}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setNotice(messages.create.draftSaved)}
              className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest px-gutter-lg py-2.5 font-label text-label-lg text-on-surface motion-state-change hover:bg-surface-container lg:hidden"
            >
              {messages.create.saveDraft}
            </button>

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
          </form>
        </section>
      </main>
    </div>
  );
}
