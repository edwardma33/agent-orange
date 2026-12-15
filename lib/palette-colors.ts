import tokens from "@/themes/agent_orange.tokens.json";

export const colorFormats = [
  { value: "hex", label: "HEX" },
  { value: "rgb", label: "RGB" },
  { value: "hsl", label: "HSL" },
  { value: "hwb", label: "HWB" },
  { value: "oklch", label: "OKLCH" },
  { value: "oklab", label: "OKLab" },
] as const;

type ColorFormat = (typeof colorFormats)[number]["value"];
type ColorTokens = typeof tokens.color | typeof tokens.light | typeof tokens["light-soft"];

export const paletteModes = [
  { value: "light", label: "Light" },
  { value: "light-soft", label: "Light-soft" },
  { value: "dark", label: "Dark" },
] as const;

export type PaletteMode = (typeof paletteModes)[number]["value"];

const paletteTokens: Record<PaletteMode, Record<string, string>> = {
  dark: tokens.color,
  light: tokens.light,
  "light-soft": tokens["light-soft"],
};

const neutralColors = new Set<string>([
  "base", "surface", "selection", "line", "muted", "dim", "foreground", "bright",
] satisfies (keyof ColorTokens)[]);

const round = (value: number, digits = 2) => Number(value.toFixed(digits));
const percent = (value: number) => `${round(value * 100)}%`;

function srgbToLinear(channel: number) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function formatColor(hex: string, format: ColorFormat) {
  if (format === "hex") return hex;

  const red = parseInt(hex.slice(1, 3), 16);
  const green = parseInt(hex.slice(3, 5), 16);
  const blue = parseInt(hex.slice(5, 7), 16);
  if (format === "rgb") return `rgb(${red} ${green} ${blue})`;

  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const chroma = max - min;

  if (format === "hsl" || format === "hwb") {
    let hue = 0;
    if (chroma > 0) {
      switch (max) {
        case r: hue = (g - b) / chroma; break;
        case g: hue = (b - r) / chroma + 2; break;
        case b: hue = (r - g) / chroma + 4; break;
      }
    }
    const degrees = round((hue * 60 + 360) % 360) % 360;
    if (format === "hwb") return `hwb(${degrees} ${percent(min)} ${percent(1 - max)})`;

    const lightness = (min + max) / 2;
    const saturation = chroma === 0 ? 0 : chroma / (1 - Math.abs(2 * lightness - 1));
    return `hsl(${degrees} ${percent(saturation)} ${percent(lightness)})`;
  }

  // Linear sRGB to Oklab matrices from https://bottosson.github.io/posts/oklab/
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const lightness = percent(0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s);
  const a = chroma === 0 ? 0 : 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const labB = chroma === 0 ? 0 : 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  if (format === "oklab") return `oklab(${lightness} ${round(a, 5)} ${round(labB, 5)})`;

  const degrees = (Math.atan2(labB, a) * 180) / Math.PI;
  return `oklch(${lightness} ${round(Math.hypot(a, labB), 5)} ${round((degrees + 360) % 360) % 360})`;
}

export function getPaletteColors(theme: PaletteMode, format: ColorFormat) {
  return Object.entries(paletteTokens[theme]).map(([name, hex]) => ({
    name,
    hex,
    value: formatColor(hex, format),
    neutral: neutralColors.has(name),
  }));
}
