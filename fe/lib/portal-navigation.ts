import type { IconName } from "@/components/ui/icon";

export type PortalDestinationId = "feed" | "market" | "mentor" | "profile";

export const PORTAL_PRIMARY_NAVIGATION = [
  {
    id: "feed",
    href: "/portal/feed",
    icon: "home",
  },
  {
    id: "market",
    href: "/portal/market",
    icon: "storefront",
  },
  {
    id: "mentor",
    href: "/portal/mentor",
    icon: "user-plus",
  },
] as const satisfies readonly {
  id: PortalDestinationId;
  href: string;
  icon: IconName;
}[];

export const PORTAL_CONTACT_NAVIGATION = [
  {
    id: "messages",
    href: "/portal/messages",
    icon: "chat",
  },
  {
    id: "notifications",
    href: "/portal/notifications",
    icon: "bell",
  },
] as const satisfies readonly {
  id: "messages" | "notifications";
  href: string;
  icon: IconName;
}[];

export const PORTAL_SECONDARY_NAVIGATION = [
  {
    id: "create",
    href: "/portal/create",
    icon: "edit-square",
  },
  {
    id: "verify",
    href: "/verify",
    icon: "shield-check",
  },
] as const satisfies readonly {
  id: string;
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
