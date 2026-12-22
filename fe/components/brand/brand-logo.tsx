import Link from "next/link";
import messages from "@/messages/vi.json";
import { Icon } from "@/components/ui/icon";

export function BrandLogo() {
  return (
    <Link
      href="/"
      aria-label={messages.brand.logoLabel}
      className="inline-flex min-h-8 items-center gap-gutter-sm rounded-md text-on-surface md:min-h-9"
    >
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary md:h-9 md:w-9">
        <Icon name="school" className="h-[18px] w-[18px] md:h-5 md:w-5" />
      </span>
      <span className="font-headline text-title-lg">
        {messages.brand.name}
      </span>
    </Link>
  );
}
