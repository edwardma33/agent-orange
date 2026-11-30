"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useId, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

const storageKey = "agent-orange-preview-theme";
const changeEvent = "agent-orange-theme-change";
const options = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] satisfies { value: Theme; label: string; Icon: typeof Sun }[];

function getTheme(): Theme {
  return window.localStorage.getItem(storageKey) === "light" ? "light" : "dark";
}

function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback);
  return () => window.removeEventListener(changeEvent, callback);
}

export function usePreviewTheme() {
  return useSyncExternalStore<Theme>(subscribe, getTheme, () => "dark");
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const theme = usePreviewTheme();
  const name = useId();
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function setTheme(value: Theme) {
    window.localStorage.setItem(storageKey, value);
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <fieldset className="inline-flex shrink-0 border border-border bg-card">
      <legend className="sr-only">Preview theme</legend>
      {options.map(({ value, label, Icon }) => (
        <label key={value} className="relative cursor-pointer">
          <input
            type="radio"
            name={name}
            value={value}
            checked={theme === value}
            onChange={() => setTheme(value)}
            className="peer sr-only"
          />
          <span className={cn(
            "flex h-8.5 items-center justify-center gap-1.5 px-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground peer-checked:bg-accent peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-[var(--agent-orange-focus-text)]",
            compact && "w-8.5 px-0 sm:w-auto sm:px-2.5",
          )}>
            <Icon className="size-3.5" aria-hidden="true" />
            <span className={compact ? "sr-only sm:not-sr-only" : undefined}>{label}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
