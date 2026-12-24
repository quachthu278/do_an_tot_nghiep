import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Icon } from "@/components/ui/icon";
import messages from "@/messages/vi.json";

export const metadata: Metadata = {
  title: messages.forgotPassword.metadataTitle,
};

export default function ForgotPasswordPage() {
  const text = messages.forgotPassword;

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <header className="flex items-center justify-between border-b border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm md:px-gutter-xl md:py-2">
        <div className="flex items-center gap-gutter-sm">
          <BrandLogo />
          <span className="hidden border-l border-outline-variant pl-gutter-sm font-body text-label-sm text-on-surface-variant md:inline">
            {messages.brand.portalLabel}
          </span>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center px-gutter-md py-gutter-xl">
        <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest md:grid-cols-2">
          <div className="flex flex-col justify-between gap-gutter-lg bg-primary p-gutter-xl text-on-primary">
            <div className="flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">
                <Icon name="verified" className="h-4 w-4" />
                <span>{text.badge}</span>
              </span>
              <h2 className="text-balance font-headline text-headline-lg leading-tight">
                {text.guideTitle}
              </h2>
              <p className="text-pretty font-body text-body-md opacity-90">
                {text.guideDescription}
              </p>
            </div>

            <ol className="m-0 flex list-none flex-col gap-gutter-sm p-0">
              {text.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex items-start gap-gutter-sm"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-on-primary/15 font-mono text-mono-sm">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-label text-label-md">{step.title}</p>
                    <p className="font-body text-label-md opacity-80">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="overflow-hidden rounded-lg border border-on-primary/15">
              <Image
                src="/images/auth/image_1.png"
                alt={text.imageAlt}
                width={1376}
                height={768}
                sizes="(min-width: 768px) 448px, 100vw"
                className="h-28 w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center gap-gutter-md p-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-surface-container text-primary">
                  <Icon name="lock" className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-mono text-mono-sm text-on-secondary-container">
                  {text.stepIndicator}
                </span>
              </div>
              <h1 className="text-balance font-headline text-headline-lg text-on-surface">
                {text.title}
              </h1>
              <p className="text-pretty font-body text-body-md text-on-surface-variant">
                {text.description}
              </p>
            </div>

            <form className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="reset-email"
                  className="font-label text-label-md text-on-surface"
                >
                  {text.emailLabel}
                </label>
                <div className="relative flex items-center">
                  <Icon
                    name="mail"
                    className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-on-surface-variant"
                  />
                  <input
                    id="reset-email"
                    type="email"
                    placeholder={text.emailPlaceholder}
                    className="w-full rounded-md border border-outline-variant bg-surface-container-low py-2.5 pl-10 pr-gutter-md font-body text-body-md text-on-surface"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-lg text-on-primary motion-state-change hover:bg-primary-container"
              >
                {text.submit}
              </button>
            </form>

            <div className="flex items-start gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-sm">
              <Icon
                name="info"
                className="mt-0.5 h-[18px] w-[18px] shrink-0 text-secondary"
              />
              <p className="text-pretty font-body text-label-md text-on-surface-variant">
                {text.info}
              </p>
            </div>

            <div className="pt-gutter-xs text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline"
              >
                <Icon name="arrow-left" className="h-4 w-4" />
                {text.back}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
