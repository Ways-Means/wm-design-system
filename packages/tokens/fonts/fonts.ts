// An app's own typefaces: defineFonts() types the config, fontsCss() turns it
// into @font-face rules and the --wm-custom-font-* variables, which the font
// roles in tokens.css take in every theme. The wm-fonts command (cli.ts)
// writes that CSS to a file.

/** A font file: a variable font gives its weight as a range, such as "100 900". */
export type FontFile = {
  src: string;
  weight?: number | `${number} ${number}`;
  style?: "normal" | "italic";
};

type Fallback = {
  /** Families to use until the face loads, or for characters it lacks. */
  fallback?: readonly string[];
};

/** A face named by its family, optionally with the files that declare it. */
export type FamilyFace = Fallback & {
  family: string;
  faces?: readonly FontFile[];
  variable?: never;
};

/** A face a font loader (next/font …) already declares, named by the variable holding its family. */
export type VariableFace = Fallback & {
  variable: `--${string}`;
  family?: never;
  faces?: never;
};

export type Face = FamilyFace | VariableFace;

/** The sans face sets text, the mono face figures and code. Either may be left to the shipped one. */
export type FontsConfig = { sans: Face; mono?: Face } | { sans?: Face; mono: Face };

export type FontsCssOptions = {
  /** Rewrites each file's src for the CSS (wm-fonts makes it relative to the output). */
  url?: (src: string) => string;
};

const roles = { sans: "--wm-custom-font-sans", mono: "--wm-custom-font-mono" } as const;
const defaultFallback = { sans: ["system-ui", "sans-serif"], mono: ["ui-monospace", "monospace"] } as const;
const formats: Record<string, string> = { woff2: "woff2", woff: "woff", ttf: "truetype", otf: "opentype" };

/** Types an app's font config; it returns the config unchanged. */
export function defineFonts(config: FontsConfig): FontsConfig {
  return config;
}

class FontsConfigError extends Error {
  override name = "FontsConfigError";
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function unknownKeys(where: string, value: Record<string, unknown>, allowed: string[]) {
  const extra = Object.keys(value).filter((key) => !allowed.includes(key));
  if (extra.length) throw new FontsConfigError(`${where}: unknown ${extra.length > 1 ? "keys" : "key"} ${extra.join(", ")}`);
}

// A family name is quoted unless it is a single identifier (sans-serif, system-ui …).
function family(name: string) {
  if (/^"(?:[^"\\]|\\.)*"$|^'(?:[^'\\]|\\.)*'$/.test(name)) return name;
  if (/^-?[A-Za-z_][\w-]*$/.test(name)) return name;
  return `"${name.replace(/["\\]/g, "\\$&")}"`;
}

function checkFile(where: string, file: unknown): asserts file is FontFile {
  if (!isObject(file)) throw new FontsConfigError(`${where}: a font file is an object with src`);
  unknownKeys(where, file, ["src", "weight", "style"]);
  if (typeof file.src !== "string" || !file.src) throw new FontsConfigError(`${where}: src is missing`);
  const extension = file.src.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? "";
  if (!formats[extension]) {
    throw new FontsConfigError(`${where}: ${file.src} is not a woff2, woff, ttf or otf file`);
  }
  const { weight, style } = file;
  const weights = typeof weight === "string" ? weight.split(" ").map(Number) : [weight ?? 400];
  if (weights.length > 2 || weights.some((w) => typeof w !== "number" || !Number.isFinite(w) || w < 1 || w > 1000)) {
    throw new FontsConfigError(`${where}: weight is a number from 1 to 1000, or a range such as "100 900"`);
  }
  if (style !== undefined && style !== "normal" && style !== "italic") {
    throw new FontsConfigError(`${where}: style is "normal" or "italic"`);
  }
}

function checkFace(name: string, face: unknown): asserts face is Face {
  if (!isObject(face)) throw new FontsConfigError(`${name}: a face is an object with family or variable`);
  unknownKeys(name, face, ["family", "variable", "fallback", "faces"]);
  const hasFamily = face.family !== undefined;
  const hasVariable = face.variable !== undefined;
  if (hasFamily === hasVariable) throw new FontsConfigError(`${name}: give family or variable, not ${hasFamily ? "both" : "neither"}`);
  if (hasFamily && (typeof face.family !== "string" || !face.family.trim())) {
    throw new FontsConfigError(`${name}: family is a font family name`);
  }
  if (hasVariable && (typeof face.variable !== "string" || !/^--[\w-]+$/.test(face.variable))) {
    throw new FontsConfigError(`${name}: variable is a CSS custom property, such as --font-sans`);
  }
  if (face.fallback !== undefined &&
    (!Array.isArray(face.fallback) || face.fallback.some((f) => typeof f !== "string" || !f.trim()))) {
    throw new FontsConfigError(`${name}: fallback is a list of font family names`);
  }
  if (face.faces !== undefined) {
    if (hasVariable) throw new FontsConfigError(`${name}: faces go with family; a variable's face is declared by its loader`);
    if (!Array.isArray(face.faces)) throw new FontsConfigError(`${name}: faces is a list of font files`);
    face.faces.forEach((file, i) => checkFile(`${name}.faces[${i}]`, file));
  }
}

/** Checks a config, throwing an error that names the face and the problem. */
export function checkFonts(config: unknown): asserts config is FontsConfig {
  if (!isObject(config)) throw new FontsConfigError("the config is an object with sans, mono or both");
  unknownKeys("config", config, ["sans", "mono"]);
  if (config.sans === undefined && config.mono === undefined) throw new FontsConfigError("config: give sans, mono or both");
  for (const name of ["sans", "mono"] as const) if (config[name] !== undefined) checkFace(name, config[name]);
}

/** The CSS for a config: an @font-face per file, then the custom font variables on :root. */
export function fontsCss(config: FontsConfig, { url = (src) => src }: FontsCssOptions = {}): string {
  checkFonts(config);
  const rules: string[] = [];
  const variables: string[] = [];
  for (const name of ["sans", "mono"] as const) {
    const face = config[name];
    if (!face) continue;
    const head = face.variable !== undefined ? `var(${face.variable})` : family(face.family);
    variables.push(`  ${roles[name]}: ${[head, ...(face.fallback ?? defaultFallback[name]).map(family)].join(", ")};`);
    for (const file of face.faces ?? []) {
      const extension = file.src.split(/[?#]/)[0].split(".").pop()!.toLowerCase();
      rules.push(
        [
          "@font-face {",
          `  font-family: ${family(face.family!)};`,
          `  font-style: ${file.style ?? "normal"};`,
          `  font-weight: ${file.weight ?? 400};`,
          "  font-display: swap;",
          `  src: url("${url(file.src).replace(/["\\]/g, "\\$&")}") format("${formats[extension]}");`,
          "}",
        ].join("\n"),
      );
    }
  }
  return `${[...rules, [":root {", ...variables, "}"].join("\n")].join("\n\n")}\n`;
}
