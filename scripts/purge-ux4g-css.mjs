import { PurgeCSS } from "purgecss";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const SOURCE_CSS = "node_modules/ux4g-web-components/styles/ux4g.css";
const OUTPUT_CSS = "public/vendor/ux4g.purged.css";

// 92% of the 7.8MB stylesheet (7.3MB) is @font-face blocks with base64-embedded
// fonts. Class-based purging can't touch @font-face — it's not tied to selector
// usage — so unused font families have to be dropped explicitly by name first.
// "Noto Sans"/"Noto Sans Display" are redundant: the project already loads
// Inter + Noto Sans Devanagari via next/font (see app/layout.tsx), so the
// --ux4g-font-family-* tokens are repointed at those in app/globals.css instead
// of falling back to generic sans-serif. Of the 5 Material Icons style
// variants (~2.68MB total), only "Outlined" is used anywhere in UX4G's own
// component examples — see .scratch/009-ux4g-integration-spike.md.
const DROPPED_FONT_FAMILIES = [
  "Noto Sans",
  "Noto Sans Display",
  "UX4G Material Icons",
  "UX4G Material Icons Round",
  "UX4G Material Icons Sharp",
  "UX4G Material Icons TwoTone",
];

function stripFontFaceBlocks(css, familyNames) {
  return css.replace(/@font-face\s*\{[^}]*\}/g, (block) => {
    const match = block.match(/font-family:\s*"?([^;"}]+)"?/);
    const family = match?.[1]?.trim();
    return familyNames.includes(family) ? "" : block;
  });
}

// Runtime injects these dynamically (open/active/expanded/selected states) —
// they won't appear as literal class-name strings in our JSX, so PurgeCSS
// can't find them by scanning content. Safelisted by pattern instead.
const DYNAMIC_STATE_SAFELIST = [
  // Bare, un-prefixed runtime state classes shared across components
  // (.is-open, .is-active, .is-selected, ...) — found by grepping the
  // vendor CSS directly; PurgeCSS's content-scan will never find these
  // as literal strings since our JSX never writes "is-open" itself.
  /^is-/,
  /^ux4g-.*-(open|active|expanded|selected|checked|disabled|focus|hover|show|hidden|current)$/,
  /^ux4g-(dropdown|modal|drawer|tab|accordion|tooltip|popover|carousel)-/,
  /^ux4g-(dark|light)/,
  /^data-/,
];

const rawCss = await readFile(SOURCE_CSS, "utf8");
const fontTrimmedCss = stripFontFaceBlocks(rawCss, DROPPED_FONT_FAMILIES);

const result = await new PurgeCSS().purge({
  css: [{ raw: fontTrimmedCss }],
  content: [
    "app/**/*.tsx",
    "components/**/*.tsx",
    "hooks/**/*.tsx",
    "lib/**/*.tsx",
  ],
  safelist: {
    standard: [],
    deep: [],
    greedy: DYNAMIC_STATE_SAFELIST,
  },
  variables: true,
});

const [{ css }] = result;
await mkdir(dirname(OUTPUT_CSS), { recursive: true });
await writeFile(OUTPUT_CSS, css, "utf8");

const bytes = Buffer.byteLength(css, "utf8");
const originalBytes = Buffer.byteLength(rawCss, "utf8");
console.log(
  `Purged CSS written to ${OUTPUT_CSS}: ${(bytes / 1024).toFixed(1)} KB uncompressed ` +
    `(from ${(originalBytes / 1024).toFixed(1)} KB, ${(100 * (1 - bytes / originalBytes)).toFixed(1)}% reduction)`
);
