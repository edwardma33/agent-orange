import { ArrowUpRight } from "lucide-react";
import { GitHubLogo } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4 sm:px-6 lg:px-8">
      <p className="text-xs text-muted-foreground">
        Agent Orange / developer themes
      </p>
      <a
        href={siteConfig.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-9 items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-[var(--agent-orange-focus-text)]"
      >
        <GitHubLogo className="size-3.5 invert dark:invert-0" /> GitHub
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    </footer>
  );
}
