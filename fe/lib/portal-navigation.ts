import type { IconName } from "@/components/ui/icon";

export type PortalDestinationId =
  | "overview"
  | "feed"
  | "library"
  | "projects";

export const PORTAL_NAVIGATION = [
  {
    id: "overview",
    href: "#overview",
    icon: "home",
  },
  {
    id: "feed",
    href: "#learning",
    icon: "sparkles",
  },
  {
    id: "library",
    href: "#textbook",
    icon: "book-open",
  },
  {
    id: "projects",
    href: "#projects",
    icon: "groups",
  },
] as const satisfies readonly {
  id: PortalDestinationId;
  href: string;
  icon: IconName;
}[];

const CONTENT_ICONS: Partial<Record<string, IconName>> = {
  learning: "sparkles",
  textbook: "storefront",
  projects: "groups",
  unipoints: "award",
  "email-verification": "shield-check",
  "message-privacy": "lock",
  "campus-meetups": "map-pin",
};

export function getContentIcon(id: string): IconName {
  const icon = CONTENT_ICONS[id];

  if (!icon) {
    throw new Error(`No icon mapping configured for "${id}".`);
  }

  return icon;
}
