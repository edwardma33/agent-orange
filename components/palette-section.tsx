import { ArrowUpRight } from "lucide-react";
import { PaletteWorkbench } from "@/components/palette-workbench";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site";

export function PaletteSection() {
  return (
    <section id="palette" aria-labelledby="palette-heading" className="scroll-mt-6 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 id="palette-heading" className="font-heading text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Palette</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">The shared color tokens behind every Agent Orange port.</p>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a
              href={`${siteConfig.githubUrl}/blob/main/themes/agent_orange.tokens.json`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-[var(--agent-orange-focus-text)]"
            >
              View tokens <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <PaletteWorkbench />
      </div>
    </section>
  );
}
