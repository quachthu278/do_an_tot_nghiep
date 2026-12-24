import Image from "next/image";
import Link from "next/link";
import messages from "@/messages/vi.json";

export function BrandLogo() {
  return (
    <Link
      href="/"
      aria-label={messages.brand.logoLabel}
      className="inline-flex min-h-12 items-center rounded-md"
    >
      <Image
        src="/brand/logo.jpg"
        alt=""
        width={1024}
        height={320}
        sizes="154px"
        className="h-12 w-auto object-contain"
      />
    </Link>
  );
}
