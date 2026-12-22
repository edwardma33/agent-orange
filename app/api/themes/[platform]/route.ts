import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { zipSync } from "fflate";
import { NextResponse } from "next/server";
import obsidianManifest from "@/themes/obsidian/manifest.json";

export const runtime = "nodejs";

const themes = {
  ghostty: {
    file: "themes/ghostty/agent_orange",
    filename: "agent_orange",
    lightFile: "themes/ghostty/agent_orange_light",
    lightFilename: "agent_orange_light",
    contentType: "text/plain; charset=utf-8",
  },
  "codex-tui": {
    file: "themes/codex/agent-orange.tmTheme",
    filename: "agent-orange.tmTheme",
    lightFile: "themes/codex/agent-orange-light.tmTheme",
    lightFilename: "agent-orange-light.tmTheme",
    contentType: "application/xml; charset=utf-8",
  },
  alacritty: {
    file: "themes/alacritty/agent_orange.toml",
    filename: "agent_orange.toml",
    lightFile: "themes/alacritty/agent_orange_light.toml",
    lightFilename: "agent_orange_light.toml",
    contentType: "application/toml; charset=utf-8",
  },
  warp: {
    file: "themes/warp/agent_orange.yml",
    filename: "agent_orange.yml",
    lightFile: "themes/warp/agent_orange_light.yml",
    lightFilename: "agent_orange_light.yml",
    contentType: "application/x-yaml; charset=utf-8",
  },
  nvim: {
    file: "themes/nvim/agent_orange.lua",
    filename: "agent_orange.lua",
    lightFilename: "agent_orange_light.lua",
    contentType: "text/x-lua; charset=utf-8",
  },
  shadcn: {
    file: "themes/shadcn/agent_orange.css",
    filename: "agent_orange.css",
    contentType: "text/css; charset=utf-8",
  },
  expo: {
    file: "themes/expo/agent-orange.js",
    filename: "agent-orange.js",
    lightFile: "themes/expo/agent-orange-light.js",
    lightFilename: "agent-orange-light.js",
    contentType: "text/javascript; charset=utf-8",
  },
  chatgpt: {
    file: "themes/chatgpt/agent_orange_dark.txt",
    filename: "agent_orange_dark.txt",
    lightFile: "themes/chatgpt/agent_orange_light.txt",
    lightFilename: "agent_orange_light.txt",
    contentType: "text/plain; charset=utf-8",
  },
} as const;

export async function GET(_request: Request, context: RouteContext<"/api/themes/[platform]">) {
  const { platform } = await context.params;
  if (platform === "obsidian") {
    const directory = join(process.cwd(), "themes/obsidian");
    const [manifest, css] = await Promise.all([
      readFile(join(directory, "manifest.json")),
      readFile(join(directory, "theme.css")),
    ]);
    const archive = zipSync({
      [obsidianManifest.name]: { "manifest.json": manifest, "theme.css": css },
    });
    return attachment(archive, "agent_orange.zip", "application/zip");
  }

  const theme = themes[platform as keyof typeof themes];

  if (!theme) {
    return new NextResponse("Theme not found", { status: 404 });
  }

  const mode = new URL(_request.url).searchParams.get("mode");
  const isLightMode = mode === "light" && ("lightFile" in theme || platform === "nvim");
  const isShadcnMode = platform === "shadcn" && (mode === "light" || mode === "dark");
  const filename = isShadcnMode ? `agent_orange.${mode}.css` : isLightMode && "lightFilename" in theme ? theme.lightFilename : theme.filename;
  const source = await readFile(join(process.cwd(), isLightMode && "lightFile" in theme ? theme.lightFile : theme.file), "utf8");
  let contents = source;

  if (platform === "nvim" && mode === "light") {
    contents = `vim.g.agent_orange_variant = "light"\n${source}`;
  }

  if (isShadcnMode) {
    const blockPattern = mode === "light" ? /:root\s*\{([\s\S]*?)\n\}/ : /\.dark\s*\{([\s\S]*?)\n\}/;
    const match = source.match(blockPattern);

    if (!match) {
      return new NextResponse("Theme mode not found", { status: 500 });
    }

    contents = `/* Agent Orange for shadcn/ui — ${mode} */\n:root {${match[1]}\n}\n`;
  }

  return attachment(contents, filename, theme.contentType);
}

function attachment(contents: BodyInit, filename: string, contentType: string) {
  return new NextResponse(contents, {
    headers: {
      "Content-Disposition": `attachment; filename=${filename}`,
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
