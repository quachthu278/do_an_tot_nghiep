import Link from "next/link";
import messages from "@/messages/vi.json";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeToggle } from "@/components/shell/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm md:px-gutter-xl">
        <BrandLogo />
        <nav
          aria-label={messages.navigation.label}
          className="order-3 flex w-full items-center gap-gutter-md overflow-x-auto md:order-none md:w-auto md:gap-gutter-lg"
        >
          <Link
            href="#features"
            className="rounded-sm py-2 font-label text-label-lg text-on-surface-variant motion-state-change hover:text-primary"
          >
            {messages.navigation.modules}
          </Link>
          <Link
            href="#safety"
            className="rounded-sm py-2 font-label text-label-lg text-on-surface-variant motion-state-change hover:text-primary"
          >
            {messages.navigation.safety}
          </Link>
          <Link
            href="#unipoints"
            className="rounded-sm py-2 font-label text-label-lg text-on-surface-variant motion-state-change hover:text-primary"
          >
            {messages.navigation.points}
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-gutter-sm">
          <ThemeToggle />
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-2 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container md:py-2.5 md:text-label-lg"
          >
            {messages.navigation.portal}
          </Link>
        </div>
      </div>
    </header>
  );
}
