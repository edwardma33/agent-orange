import { ArrowUpRight } from "lucide-react";
import { PaletteWorkbench } from "@/components/palette-workbench";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function PaletteSection() {
  return (
    <section id="palette" aria-labelledby="palette-heading" className="scroll-mt-6 border-y border-border">
      <div className="px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h2 id="palette-heading" className="font-heading text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Palette</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">Dark, light, and light-soft tokens from the shared palette. Light-soft is the Neovim light editor palette.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ThemeToggle variant="palette" />
            <a
              href={`${siteConfig.githubUrl}/blob/main/themes/agent_orange.tokens.json`}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              View tokens <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
            </a>
          </div>
        </div>

        <PaletteWorkbench />
      </div>
    </section>
  );
}
