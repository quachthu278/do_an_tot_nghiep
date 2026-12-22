import Link from "next/link";
import messages from "@/messages/vi.json";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeToggle } from "@/components/shell/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface-container-lowest">
      <div className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm md:px-gutter-xl">
        <BrandLogo />
        <nav
          aria-label={messages.navigation.label}
          className="hidden items-center gap-gutter-lg md:flex"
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
            href="/portal"
            className="inline-flex items-center justify-center rounded-md bg-primary px-gutter-md py-1.5 font-label text-label-md text-on-primary motion-state-change hover:bg-primary-container hover:text-on-primary-container md:px-gutter-lg md:py-2 md:text-label-lg"
          >
            <span className="md:hidden">{messages.navigation.portalMobile}</span>
            <span className="hidden md:inline">{messages.navigation.portal}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
