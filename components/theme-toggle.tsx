"use client";

import { Moon, Sun, SunDim } from "lucide-react";
import { useEffect, useId, useSyncExternalStore } from "react";
import { paletteModes, type PaletteMode } from "@/lib/palette-colors";
import { cn } from "@/lib/utils";

const storageKey = "agent-orange-preview-theme";
const changeEvent = "agent-orange-theme-change";
const icons = { light: Sun, "light-soft": SunDim, dark: Moon } satisfies Record<PaletteMode, typeof Sun>;

function isPaletteMode(value: string | null): value is PaletteMode {
  return paletteModes.some((mode) => mode.value === value);
}

function getTheme(): PaletteMode {
  const stored = window.localStorage.getItem(storageKey);
  return isPaletteMode(stored) ? stored : "dark";
}

function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback);
  return () => window.removeEventListener(changeEvent, callback);
}

export function usePreviewTheme() {
  return useSyncExternalStore<PaletteMode>(subscribe, getTheme, () => "dark");
}

export function ThemeToggle({ compact = false, variant = "site" }: { compact?: boolean; variant?: "site" | "palette" }) {
  const theme = usePreviewTheme();
  const name = useId();
  const choices = variant === "palette" ? paletteModes : paletteModes.filter((mode) => mode.value !== "light-soft");
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.palette = theme;
  }, [theme]);

  function setTheme(value: PaletteMode) {
    window.localStorage.setItem(storageKey, value);
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <fieldset className="inline-flex shrink-0 border border-border bg-card">
      <legend className="sr-only">{variant === "palette" ? "Palette" : "Preview theme"}</legend>
      {choices.map(({ value, label }) => {
        const Icon = icons[value];
        // Light-soft uses the light site chrome, so the header toggle stays on Light.
        const checked = variant === "palette" ? theme === value : value === "dark" ? theme === "dark" : theme !== "dark";
        return (
          <label key={value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={value}
              checked={checked}
              onChange={() => setTheme(value)}
              onClick={() => setTheme(value)}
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
        );
      })}
    </fieldset>
  );
}
