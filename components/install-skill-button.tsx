"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type CopyState = "idle" | "copied" | "unavailable";

export function InstallSkillButton({ command }: { command: string }) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timeout = window.setTimeout(() => setState("idle"), 1800);
    return () => window.clearTimeout(timeout);
  }, [state]);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setState("copied");
    } catch {
      setState("unavailable");
    }
  }

  const copied = state === "copied";
  const label = copied ? "Copied" : state === "unavailable" ? "Retry copy" : "Copy command";
  const Icon = copied ? Check : Copy;

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={copyCommand}
        aria-label={state === "unavailable" ? "Retry copying the install command" : "Copy install command"}
        className="min-w-29 cursor-pointer"
      >
        <Icon data-icon="inline-start" aria-hidden="true" />
        {label}
      </Button>
      <span role="status" className={state === "unavailable" ? "basis-full self-center text-xs text-[var(--danger-muted-foreground)]" : "sr-only"}>
        {copied ? "Install command copied to clipboard." : state === "unavailable" ? "Clipboard unavailable. Select the command to copy it manually." : ""}
      </span>
    </>
  );
}
