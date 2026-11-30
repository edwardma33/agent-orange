"use client";

import Image from "next/image";
import { ArrowDownRight, Check, CircleAlert, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePreviewTheme } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { colorFormats, getPaletteColors } from "@/lib/palette-colors";
import { exportFormats } from "@/lib/palette-exports";
import { cn } from "@/lib/utils";

type ExportFormat = (typeof exportFormats)[number];
type ColorFormat = (typeof colorFormats)[number];
type CopyFeedback = {
  kind: "swatch" | "export";
  key: string;
  status: "copied" | "failed";
  message: string;
};

const exportGroups = ["Data & styles", "Languages"] satisfies ExportFormat["group"][];
const darkLogos = new Set<ExportFormat["value"]>(["go", "php", "rust"]);

function ExportLabel({ format, dark }: { format: ExportFormat; dark: boolean }) {
  const variant = dark && darkLogos.has(format.value) ? "-dark" : "";
  return (
    <span className="flex items-center gap-2">
      <Image
        src={`/palette/${format.value}${variant}.svg`}
        alt=""
        width={16}
        height={16}
        loading="eager"
        className={cn(
          "size-4 shrink-0 object-contain",
          (format.value === "toml" || format.value === "yaml") && "dark:invert",
        )}
      />
      {format.label}
    </span>
  );
}

export function PaletteWorkbench() {
  const theme = usePreviewTheme();
  const [colorFormat, setColorFormat] = useState<ColorFormat>(colorFormats[0]);
  const [exportFormat, setExportFormat] = useState<ExportFormat>(exportFormats[0]);
  const [feedback, setFeedback] = useState<CopyFeedback | null>(null);
  const copyRequest = useRef(0);

  useEffect(() => {
    if (feedback?.status !== "copied") return;
    const timeout = window.setTimeout(() => setFeedback(null), 2000);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function copy({ kind, key, value, label }: {
    kind: CopyFeedback["kind"];
    key: string;
    value: string;
    label: string;
  }) {
    const request = ++copyRequest.current;
    try {
      await navigator.clipboard.writeText(value);
      if (request === copyRequest.current) {
        setFeedback({ kind, key, status: "copied", message: `Copied ${label}.` });
      }
    } catch {
      if (request === copyRequest.current) {
        const target = kind === "export" ? "the preview" : "the color value";
        setFeedback({ kind, key, status: "failed", message: `Clipboard unavailable. Select ${target} to copy it manually.` });
      }
    }
  }

  const dark = theme === "dark";
  const modeLabel = dark ? "Dark" : "Light";
  const colors = getPaletteColors(theme, colorFormat.value);
  const groups = [
    { title: "Surfaces & text", colors: colors.filter(({ neutral }) => neutral), columns: "lg:grid-cols-2" },
    { title: "Focus & semantic colors", colors: colors.filter(({ neutral }) => !neutral), columns: "lg:grid-cols-3" },
  ];
  const colorKey = `${theme}:${colorFormat.value}:`;
  const exportKey = `${colorKey}${exportFormat.value}`;
  const snippet = exportFormat.serialize(colors);
  const exportFeedback = feedback?.kind === "export" && feedback.key === exportKey ? feedback : null;
  const swatchFeedback = feedback?.kind === "swatch" && feedback.key.startsWith(colorKey) ? feedback : null;
  const copyError = swatchFeedback?.status === "failed" ? swatchFeedback.message : null;
  const ExportCopyIcon = exportFeedback?.status === "copied" ? Check : Copy;

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-4">
        <p className={cn("text-sm", copyError ? "text-[var(--danger-muted-foreground)]" : "text-muted-foreground")}>
          {copyError ?? "Select a swatch to copy its value."}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-2">
            <label htmlFor="palette-color-format" className="text-xs text-muted-foreground">Color format</label>
            <Select
              value={colorFormat.value}
              items={colorFormats}
              onValueChange={(value) => {
                const nextFormat = colorFormats.find((format) => format.value === value);
                if (nextFormat) setColorFormat(nextFormat);
              }}
            >
              <SelectTrigger id="palette-color-format" className="min-w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end" alignItemWithTrigger={false}>
                <SelectGroup>
                  {colorFormats.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <a href="#palette-export" className="inline-flex h-8 items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
            Export <ArrowDownRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[2fr_3fr]">
        {groups.map(({ title, colors, columns }) => (
          <div key={title}>
            <h3 className="mb-3 font-mono text-xs font-medium text-foreground">{title}</h3>
            <ul role="list" className={cn("grid grid-cols-2 gap-px p-px sm:grid-cols-4", columns)}>
              {colors.map(({ name, hex, value }) => {
                const key = `${colorKey}${name}`;
                const status = swatchFeedback?.key === key ? swatchFeedback.status : null;
                const CopyIcon = status === "copied" ? Check : status === "failed" ? CircleAlert : Copy;
                return (
                  <li key={name} className="min-w-0 outline-1 outline-border">
                    <button
                      type="button"
                      aria-label={`Copy ${name} color value ${value}`}
                      onClick={() => copy({ kind: "swatch", key, value, label: `${name} color` })}
                      className="flex h-full w-full cursor-pointer flex-col bg-card text-left font-mono text-xs leading-4 transition-colors hover:bg-accent focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      <span aria-hidden="true" className="block h-10 w-full shrink-0 border-b border-border" style={{ backgroundColor: hex }} />
                      <span className="flex w-full items-start justify-between gap-1.5 px-2.5 pt-2">
                        <span className="min-w-0 wrap-anywhere text-foreground">{name}</span>
                        <CopyIcon aria-hidden="true" className={cn(
                          "size-3.5 shrink-0 text-muted-foreground",
                          status === "copied" && "text-[var(--success-muted-foreground)]",
                          status === "failed" && "text-[var(--danger-muted-foreground)]",
                        )} />
                      </span>
                      <code data-color-value className="mt-1 w-full px-2.5 pb-2.5 font-mono text-[11px] wrap-anywhere text-muted-foreground select-text">{value}</code>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div id="palette-export" className="mt-10 scroll-mt-6 border-t border-border pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">Export palette</h3>
          <div className="flex items-center gap-2">
            <Select
              items={exportFormats}
              value={exportFormat.value}
              onValueChange={(value) => {
                const nextFormat = exportFormats.find((format) => format.value === value);
                if (nextFormat) setExportFormat(nextFormat);
              }}
            >
              <SelectTrigger aria-label="Export format" className="w-36">
                <SelectValue><ExportLabel format={exportFormat} dark={dark} /></SelectValue>
              </SelectTrigger>
              <SelectContent align="end" alignItemWithTrigger={false} className="max-h-72">
                {exportGroups.map((group, index) => (
                  <div key={group}>
                    {index > 0 && <SelectSeparator />}
                    <SelectGroup>
                      <SelectLabel>{group}</SelectLabel>
                      {exportFormats.filter((format) => format.group === group).map((format) => (
                        <SelectItem key={format.value} value={format.value}>
                          <ExportLabel format={format} dark={dark} />
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </div>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              variant="outline"
              className="min-w-26 cursor-pointer"
              onClick={() => copy({ kind: "export", key: exportKey, value: snippet, label: `the ${modeLabel.toLowerCase()} palette` })}
            >
              <ExportCopyIcon data-icon="inline-start" aria-hidden="true" />
              {exportFeedback?.status === "copied" ? "Copied" : "Copy palette"}
            </Button>
          </div>
        </div>
        {exportFeedback?.status === "failed" && (
          <p className="mt-3 text-sm text-[var(--danger-muted-foreground)]">{exportFeedback.message}</p>
        )}
        <div className="mt-4 min-w-0 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border px-3 py-2 font-mono text-xs">
            <span className="text-foreground">{exportFormat.filename}</span>
            <span className="text-muted-foreground">{modeLabel} palette · {colors.length} colors · {colorFormat.label}</span>
          </div>
          <pre
            key={exportKey}
            tabIndex={0}
            aria-label={`${exportFormat.label} preview`}
            className="max-h-72 overflow-auto px-3 py-3 font-mono text-xs leading-5 wrap-anywhere whitespace-pre-wrap text-foreground selection:bg-accent selection:text-accent-foreground [tab-size:4] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-4 sm:wrap-normal sm:whitespace-pre"
          ><code>{snippet}</code></pre>
        </div>
      </div>

      <span role="status" className="sr-only">{(exportFeedback ?? swatchFeedback)?.message}</span>
    </>
  );
}
