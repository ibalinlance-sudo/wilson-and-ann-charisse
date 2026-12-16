// Colours of the opening screen (dashboard → Opening). The passport opening (components/PassportIntro.tsx) is drawn in CSS;
// these envelope colours are kept for the dashboard but the passport no longer uses them.

export const OPENING_COLORS: { key: string; label: string; hint: string; def: string }[] = [
  { key: "envelope", label: "Envelope", hint: "The paper of the envelope and its flap", def: "#f1e6d6" },
  { key: "stripe1", label: "Liner stripe 1", hint: "Dark stripe inside the envelope", def: "#6e1a2c" },
  { key: "stripe2", label: "Liner stripe 2", hint: "Light stripe inside the envelope", def: "#f6eee4" },
  { key: "petal", label: "Liner flowers", hint: "Roses and leaves printed on the liner", def: "#c98468" },
  { key: "ink", label: "Flower outlines", hint: "Line drawing of the liner flowers", def: "#6e1a2c" },
  { key: "seal", label: "Wax seal", hint: "The seal that cracks open", def: "#7a1c30" },
];

const HEX = /^#[0-9a-f]{6}$/i;

// Bouquets included with the site (public/decoration). Tall ones hang down the envelope's side automatically.
export const BOUQUETS: [src: string, name: string, tall: boolean][] = [
  ["/decoration/bottom-left.webp", "Pampas, monstera & cream roses (left)", false],
  ["/decoration/bottom-right.webp", "Pampas, monstera & cream roses (right)", false],
];
/** The envelope's bouquet. Bouquets of the earlier template (no longer in public/decoration) that a dashboard save may still
 *  hold mean "the default" now, so the envelope never shows a missing picture. */
const RETIRED = new Set(["/decoration/envelope-deco.webp", "/decoration/bottom-left-deco.webp", "/decoration/left-corner.webp", "/decoration/peony-corner.webp", "/decoration/orchid-calla.webp", "/decoration/peony-bouquet.webp", "/decoration/bottomleft.webp", "/decoration/rose-corner.webp", "/decoration/corner-deco.webp"]);
export const bouquetSrc = (v: string | undefined, def: string) => (v && RETIRED.has(v) ? def : v ?? def);

/** Blend a #rrggbb colour toward white (t > 0) or black (t < 0). */
export function tint(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const to = t > 0 ? 255 : 0, k = Math.abs(t);
  const ch = (v: number) => Math.round(v + (to - v) * k).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}

/** Multiply a #rrggbb colour's channels (keeps a red a red when lightening it, unlike blending with white). */
const scale = (hex: string, f: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.min(255, Math.round(v * f)).toString(16).padStart(2, "0");
  return `#${ch(n >> 16)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
};

export type OpeningPalette = ReturnType<typeof openingPalette>;

/** Colours for the envelope artwork; light and dark tones are derived from the chosen (or default) colours. */
export function openingPalette(colors: Record<string, string> | undefined) {
  const set = (k: string) => { const v = colors?.[k]; return v && HEX.test(v) ? v.toLowerCase() : null; };
  const def = (k: string) => OPENING_COLORS.find((c) => c.key === k)!.def;
  const env = set("envelope") ?? def("envelope"), petal = set("petal") ?? def("petal"), seal = set("seal") ?? def("seal");
  return {
    env,
    envLight: tint(env, 0.05),
    envLighter: tint(env, 0.08),
    envShade: tint(env, -0.07),
    envDeep: tint(env, -0.11),
    edge: tint(env, 0.45),
    stripe1: set("stripe1") ?? def("stripe1"),
    stripe2: set("stripe2") ?? def("stripe2"),
    petal,
    petalLight: tint(petal, 0.2),
    ink: set("ink") ?? def("ink"),
    waxHi: scale(seal, 1.48),
    wax: seal,
    waxDark: scale(seal, 0.52),
    waxIn1: scale(seal, 0.74),
    waxIn2: scale(seal, 1.05),
  };
}
