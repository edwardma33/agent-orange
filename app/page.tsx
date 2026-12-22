import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Bot, Download } from "lucide-react";
import { InstallSkillButton } from "@/components/install-skill-button";
import { JsonLd } from "@/components/json-ld";
import { PaletteSection } from "@/components/palette-section";
import { SiteFooter } from "@/components/site-footer";
import { GitHubLogo, SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { skillPort, themePorts } from "@/lib/ports";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import tokens from "@/themes/agent_orange.tokens.json";
import styles from "./hero-tagline.module.css";

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${absoluteUrl("/")}#website`,
      url: absoluteUrl("/"),
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${absoluteUrl("/")}#source`,
      name: siteConfig.name,
      description: siteConfig.description,
      url: absoluteUrl("/"),
      codeRepository: siteConfig.githubUrl,
      license: `${siteConfig.githubUrl}/blob/main/LICENSE`,
      programmingLanguage: ["Lua", "CSS", "JavaScript", "TOML", "YAML"],
      runtimePlatform: [...themePorts.map((port) => port.name), "Rex"],
      isAccessibleForFree: true,
    },
  ],
};

type SharedPreviewColor = keyof typeof tokens.color & keyof typeof tokens.light & keyof typeof tokens["light-soft"];

const previewColors = [
  { name: "base", style: "text-foreground" },
  { name: "foreground", style: "text-foreground" },
  { name: "focus", style: "text-[var(--agent-orange-focus-text)]" },
  { name: "success", style: "text-[var(--agent-orange-success)]" },
  { name: "warning", style: "text-[var(--agent-orange-warning)]" },
  { name: "danger", style: "text-[var(--agent-orange-danger)]" },
] satisfies { name: SharedPreviewColor; style: string }[];

const downloadClassName = buttonVariants({ variant: "outline", size: "lg" });

export default function Home() {
  return (
    <>
      <JsonLd data={homepageJsonLd} />
      <SiteHeader />

      <main>
        <section aria-labelledby="hero-heading" className="grid min-w-0 gap-10 px-5 py-14 sm:px-8 sm:py-16">
          <div>
            <h1 id="hero-heading" className="font-heading text-[clamp(1.75rem,8.2vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl">
              Agent Orange
              <span className="block">
                <span className={styles.tagline}>
                  <span>Built for signal.</span>
                </span>
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Near-black developer themes for your terminal, editor, and apps. Orange marks focus while quiet semantic color keeps changes, warnings, and errors easy to read.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a href="#ports" className={cn(buttonVariants({ size: "lg" }), "h-11 px-4 text-sm")}>
                Explore ports <ArrowDown data-icon="inline-end" aria-hidden="true" />
              </a>
              <a href="#palette" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-4 text-sm")}>
                View palette <ArrowDown data-icon="inline-end" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="min-w-0 border border-border bg-card">
            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border px-4 py-3 font-mono text-xs sm:px-5">
              <span>agent_orange.tokens.json</span>
              <span className="text-muted-foreground">
                <span className="hidden light-soft:inline">Light-soft</span>
                <span className="dark:hidden light-soft:hidden">Light</span>
                <span className="hidden dark:inline">Dark</span>
                {" palette"}
              </span>
            </figcaption>
            <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-6 sm:px-5 sm:py-5 sm:text-sm sm:leading-7">
              <code>
                {"{\n"}
                {previewColors.map(({ name, style }, index) => (
                  <span key={name}>
                    {"  "}<span className="text-[var(--agent-orange-member)]">&quot;{name}&quot;</span>{": "}
                    <span className={style}>
                      <span className="hidden light-soft:inline">&quot;{tokens["light-soft"][name]}&quot;</span>
                      <span className="dark:hidden light-soft:hidden">&quot;{tokens.light[name]}&quot;</span>
                      <span className="hidden dark:inline">&quot;{tokens.color[name]}&quot;</span>
                    </span>
                    {index < previewColors.length - 1 ? ",\n" : "\n"}
                  </span>
                ))}
                {"}"}
              </code>
            </pre>
          </figure>
        </section>

        <section id="ports" aria-labelledby="ports-heading" className="scroll-mt-6 border-t border-border bg-secondary/40">
          <div className="px-5 py-14 sm:px-8 sm:py-16">
            <h2 id="ports-heading" className="font-heading text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Theme ports</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              Each port follows the same quiet foundation, expressed through its platform&apos;s native conventions.
            </p>

            <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              {themePorts.map((port) => (
                <article key={port.slug} className="flex min-w-0 flex-col border border-border bg-card p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="grid size-9 place-items-center border border-border bg-background">
                      {port.logo ? (
                        <Image src={port.logo} alt="" width={18} height={18} unoptimized className="size-4.5 invert dark:invert-0" />
                      ) : (
                        <Bot className="size-4.5" aria-hidden="true" />
                      )}
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">{port.kind}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight">
                    <Link href={port.pagePath} className="group inline-flex items-center gap-2 transition-colors hover:text-[var(--agent-orange-focus-text)]">
                      {port.name}
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-current" aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{port.description}</p>
                  <div className="mt-5 border-t border-border pt-4">
                    <p className="font-mono text-xs leading-5 wrap-anywhere">{port.filePath}</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{port.format}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <a href={port.sourceHref} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "icon-lg" })} aria-label={`View ${port.name} source on GitHub`}>
                        <GitHubLogo className="size-4 invert dark:invert-0" />
                      </a>
                      {port.downloadPath && port.modes === "bundled" ? (
                        <a href={port.downloadPath} className={downloadClassName} aria-label={`Download ${port.name} theme ZIP`}>
                          <Download data-icon="inline-start" aria-hidden="true" /> Download ZIP
                        </a>
                      ) : port.downloadPath && port.modes && (
                        <div className="flex flex-wrap gap-2">
                          {(["Light", "Dark"] as const).map((mode) => (
                            <a key={mode} href={`${port.downloadPath}?mode=${mode.toLowerCase()}`} className={downloadClassName} aria-label={`Download ${port.name} ${mode.toLowerCase()} theme`}>
                              <Download data-icon="inline-start" aria-hidden="true" /> {mode}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {skillPort.installCommand && (
              <article className="mt-3 grid gap-4 border border-border bg-card p-4 sm:mt-4 sm:p-5">
                <div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight">
                    <Link href={skillPort.pagePath} className="group inline-flex items-center gap-2 transition-colors hover:text-[var(--agent-orange-focus-text)]">
                      {skillPort.name}
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-current" aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{skillPort.description}</p>
                </div>
                <div className="flex min-w-0 flex-wrap items-stretch gap-2">
                  <code className="min-w-0 grow border border-border bg-background px-3 py-2 font-mono text-xs leading-5 wrap-anywhere">{skillPort.installCommand}</code>
                  <a href={skillPort.sourceHref} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "icon-lg" })} aria-label="View Agent Orange Skill source on GitHub">
                    <GitHubLogo className="size-4 invert dark:invert-0" />
                  </a>
                  <InstallSkillButton command={skillPort.installCommand} />
                </div>
              </article>
            )}
          </div>
        </section>

        <PaletteSection />
      </main>

      <SiteFooter />
    </>
  );
}
