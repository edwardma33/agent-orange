import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function GitHubLogo({ className }: { className: string }) {
  return (
    <Image
      src="https://cdn.simpleicons.org/github/e8e8e8"
      alt=""
      aria-hidden="true"
      width={16}
      height={16}
      unoptimized
      className={className}
    />
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Agent Orange home">
          <span className="grid size-7 place-items-center bg-[var(--agent-orange-focus)] font-mono text-xs font-bold text-[#111111]" aria-hidden="true">
            AO
          </span>
          <span className="font-heading text-sm font-bold tracking-[-0.02em]">Agent Orange</span>
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground sm:gap-5">
          <Link href="/#ports" className="hidden transition-colors hover:text-foreground sm:block">
            Ports
          </Link>
          <Link href="/#palette" className="hidden transition-colors hover:text-foreground sm:block">
            Palette
          </Link>
          <ThemeToggle compact />
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-9 px-0 sm:w-auto sm:px-2.5")}
          >
            <GitHubLogo className="size-4 invert dark:invert-0" />
            <span className="sr-only sm:not-sr-only">GitHub</span>
            <ArrowUpRight className="hidden sm:block" data-icon="inline-end" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
