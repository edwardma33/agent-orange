type Palette = readonly { name: string; value: string }[];

type PaletteExport = {
  value: string;
  label: string;
  filename: string;
  group: "Data & styles" | "Languages";
  serialize: (colors: Palette) => string;
};

const quote = JSON.stringify;
const snakeCase = (name: string) => name.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
const pascalCase = (name: string) => name.charAt(0).toUpperCase() + name.slice(1);
const rustField = (name: string) => name === "type" ? "r#type" : snakeCase(name);

function lines(colors: Palette, render: (name: string, quotedValue: string) => string) {
  return colors.map(({ name, value }) => render(name, quote(value))).join("\n");
}

export const exportFormats = [
  {
    value: "json", label: "JSON", filename: "palette.json", group: "Data & styles",
    serialize: (colors) => quote(Object.fromEntries(colors.map(({ name, value }) => [name, value])), null, 2),
  },
  {
    value: "toml", label: "TOML", filename: "palette.toml", group: "Data & styles",
    serialize: (colors) => lines(colors, (name, value) => `${name} = ${value}`),
  },
  {
    value: "yaml", label: "YAML", filename: "palette.yaml", group: "Data & styles",
    serialize: (colors) => lines(colors, (name, value) => `${name}: ${value}`),
  },
  {
    value: "css", label: "CSS", filename: "palette.css", group: "Data & styles",
    serialize: (colors) => {
      const variables = colors.map(({ name, value }) => `  --agent-orange-${snakeCase(name).replaceAll("_", "-")}: ${value};`);
      return `:root {\n${variables.join("\n")}\n}`;
    },
  },
  {
    value: "typescript", label: "TypeScript", filename: "palette.ts", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name) => `  readonly ${name}: string;`);
      const values = lines(colors, (name, value) => `  ${name}: ${value},`);
      return `export const palette: Palette = {\n${values}\n};\n\nexport type Palette = {\n${fields}\n};`;
    },
  },
  {
    value: "javascript", label: "JavaScript", filename: "palette.js", group: "Languages",
    serialize: (colors) => `export const palette = {\n${lines(colors, (name, value) => `  ${name}: ${value},`)}\n};`,
  },
  {
    value: "python", label: "Python", filename: "palette.py", group: "Languages",
    serialize: (colors) => `PALETTE = {\n${lines(colors, (name, value) => `    ${quote(name)}: ${value},`)}\n}`,
  },
  {
    value: "rust", label: "Rust", filename: "palette.rs", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name) => `    pub ${rustField(name)}: &'static str,`);
      const values = lines(colors, (name, value) => `    ${rustField(name)}: ${value},`);
      return `pub const PALETTE: Palette = Palette {\n${values}\n};\n\npub struct Palette {\n${fields}\n}`;
    },
  },
  {
    value: "go", label: "Go", filename: "palette.go", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name) => `\t${pascalCase(name)} string \`json:"${name}"\``);
      const values = lines(colors, (name, value) => `\t${pascalCase(name)}: ${value},`);
      return `package palette\n\nvar AgentOrange = Palette{\n${values}\n}\n\ntype Palette struct {\n${fields}\n}`;
    },
  },
  {
    value: "java", label: "Java", filename: "Palette.java", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name, value) => `    public static final String ${snakeCase(name).toUpperCase()} = ${value};`);
      return `public final class Palette {\n    private Palette() {}\n\n${fields}\n}`;
    },
  },
  {
    value: "csharp", label: "C#", filename: "Palette.cs", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name, value) => `    public const string ${pascalCase(name)} = ${value};`);
      return `public static class Palette\n{\n${fields}\n}`;
    },
  },
  {
    value: "cpp", label: "C++", filename: "palette.hpp", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name, value) => `    static constexpr const char* ${snakeCase(name)} = ${value};`);
      return `#pragma once\n\nstruct Palette {\n${fields}\n};`;
    },
  },
  {
    value: "kotlin", label: "Kotlin", filename: "Palette.kt", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name, value) => `    const val ${snakeCase(name).toUpperCase()} = ${value}`);
      return `object Palette {\n${fields}\n}`;
    },
  },
  {
    value: "swift", label: "Swift", filename: "Palette.swift", group: "Languages",
    serialize: (colors) => {
      const fields = lines(colors, (name, value) => `    public static let ${name} = ${value}`);
      return `public enum Palette {\n${fields}\n}`;
    },
  },
  {
    value: "ruby", label: "Ruby", filename: "palette.rb", group: "Languages",
    serialize: (colors) => `PALETTE = {\n${lines(colors, (name, value) => `  ${quote(name)} => ${value},`)}\n}.freeze`,
  },
  {
    value: "php", label: "PHP", filename: "palette.php", group: "Languages",
    serialize: (colors) => `<?php\n\n$palette = [\n${lines(colors, (name, value) => `    ${quote(name)} => ${value},`)}\n];`,
  },
  {
    value: "lua", label: "Lua", filename: "palette.lua", group: "Languages",
    serialize: (colors) => `return {\n${lines(colors, (name, value) => `  ${name} = ${value},`)}\n}`,
  },
] as const satisfies readonly PaletteExport[];
