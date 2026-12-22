"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { PORTAL_NAVIGATION } from "@/lib/portal-navigation";
import messages from "@/messages/vi.json";

export function QuickCreateMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="relative min-w-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="portal-quick-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="flex min-h-12 w-full flex-col items-center justify-center gap-1 rounded-md px-1 py-1 text-on-surface-variant motion-state-change hover:bg-surface-container"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-on-primary">
          <Icon name="plus" className="h-4 w-4" />
        </span>
        <span className="font-label text-label-sm">
          {messages.portal.createAction}
        </span>
      </button>
      {isOpen ? (
        <div
          id="portal-quick-menu"
          className="motion-surface-enter absolute bottom-[calc(100%+0.5rem)] right-0 z-50 w-60 rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-sm"
        >
          <p className="px-gutter-sm py-gutter-xs font-headline text-title-md text-on-surface">
            {messages.portal.quickMenuTitle}
          </p>
          <nav aria-label={messages.portal.quickMenuLabel}>
            <ul className="m-0 list-none p-0">
              {PORTAL_NAVIGATION.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex min-h-11 items-center gap-gutter-sm rounded-md px-gutter-sm font-label text-label-lg text-on-surface-variant motion-state-change hover:bg-surface-container hover:text-on-surface"
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                    {messages.portal.navigation[item.id]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </li>
  );
}
