"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/icon";
import messages from "@/messages/vi.json";

type Theme = "dark" | "light";
const THEME_CHANGE_EVENT = "uninexus-theme-change";

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribeToTheme(onThemeChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onThemeChange);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange);
  };
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

export function ThemeToggle({ className = "" }: Readonly<{ className?: string }>) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function toggleTheme() {
    const root = document.documentElement;
    root.dataset.theme = theme === "dark" ? "light" : "dark";

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <button
      type="button"
      aria-label={
        theme === "dark"
          ? messages.theme.switchToLight
          : messages.theme.switchToDark
      }
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface-variant motion-state-change hover:bg-surface-container ${className}`}
    >
      <Icon
        name={theme === "dark" ? "sun" : "moon"}
        className="h-5 w-5"
      />
    </button>
  );
}
