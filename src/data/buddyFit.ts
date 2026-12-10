// Per-buddy clothing fit data.
//
// Clothing/decoration item SVGs are drawn against a canonical character layout
// (head top ~y16, body center ~y46, pants ~y63, feet ~y82, accessory ~y52 in a
// 100x100 space). Each actual buddy has a different body shape (head top varies
// from y12 to y30, body width from ~8 to ~44 units), so every equipped item is
// wrapped in a transform that maps the canonical slot anchor onto this buddy's
// real body anchor:  translate(50, y) scale(s) translate(-50, -anchorY)
//
// Anchors were estimated from each buddy's fullSvg geometry (eyes, body blob,
// stem/legs, base ellipse). x is always 50 (all buddies are horizontally centered).

export interface SlotFit {
  /** y of the slot anchor on this buddy (100-space) */
  y: number;
  /** scale factor relative to the canonical item size */
  s: number;
}

export interface BuddyFit {
  head: SlotFit;
  outfit: SlotFit;
  pants: SlotFit;
  footwear: SlotFit;
  accessory: SlotFit;
}

/** Canonical slot anchor y in the item SVGs (itemProperties.ts) */
export const SLOT_ANCHOR_Y: Record<string, number> = {
  headwear: 17,
  outfit: 46,
  pants: 63,
  footwear: 82,
  accessory: 52,
};

const DEFAULT_FIT: BuddyFit = {
  head: { y: 16, s: 1 },
  outfit: { y: 46, s: 1 },
  pants: { y: 63, s: 1 },
  footwear: { y: 82, s: 1 },
  accessory: { y: 52, s: 1 },
};

/**
 * Fit table per park buddy:
 *  - peoples-park 小叶: wide blob y27.5–72.5, no legs (shoes sit on blob bottom)
 *  - zhongshan-park 芽芽: small sprout head y30–45, thin stem body, base ellipse at ~75
 *  - century-park 风铃: blob y30–69, hanging clapper stem to 81
 *  - gongqing-park 森森: blob y25–74, trunk rect 74–88
 *  - huangxing-park 花花: big round head y18–58, thin stem 56–80
 *  - yangpu-park 香香: narrow floating blob y20–65, no feet
 *  - fuxing-park 岛岛: wide water-drop blob y20–72, no feet
 *  - jiangpu-park 芽芽: small sprout head y29–45, stem 40–80, base 74–86
 *  - songhe-park 松松: large pine body y14–62, short legs 60–82
 *  - heping-park 和和: dove — small head y19–37, plump body y30–70, no legs
 */
export const buddyFit: Record<string, BuddyFit> = {
  "peoples-park": {
    head: { y: 25, s: 1.25 },
    outfit: { y: 47, s: 1.25 },
    pants: { y: 59, s: 1.25 },
    footwear: { y: 72, s: 1.1 },
    accessory: { y: 52, s: 1.15 },
  },
  "zhongshan-park": {
    head: { y: 30, s: 0.8 },
    outfit: { y: 55, s: 0.65 },
    pants: { y: 66, s: 0.6 },
    footwear: { y: 79, s: 0.85 },
    accessory: { y: 52, s: 0.8 },
  },
  "century-park": {
    head: { y: 28, s: 0.9 },
    outfit: { y: 48, s: 0.9 },
    pants: { y: 58, s: 0.7 },
    footwear: { y: 80, s: 0.8 },
    accessory: { y: 53, s: 0.9 },
  },
  "gongqing-park": {
    head: { y: 23, s: 0.9 },
    outfit: { y: 50, s: 1.0 },
    pants: { y: 62, s: 0.7 },
    footwear: { y: 86, s: 0.8 },
    accessory: { y: 55, s: 0.9 },
  },
  "huangxing-park": {
    head: { y: 17, s: 1.3 },
    outfit: { y: 58, s: 0.7 },
    pants: { y: 68, s: 0.6 },
    footwear: { y: 80, s: 0.8 },
    accessory: { y: 44, s: 1.1 },
  },
  "yangpu-park": {
    head: { y: 18, s: 1.0 },
    outfit: { y: 42, s: 1.0 },
    pants: { y: 54, s: 0.85 },
    footwear: { y: 65, s: 0.85 },
    accessory: { y: 47, s: 1.0 },
  },
  "fuxing-park": {
    head: { y: 18, s: 1.15 },
    outfit: { y: 48, s: 1.25 },
    pants: { y: 61, s: 1.15 },
    footwear: { y: 71, s: 1.0 },
    accessory: { y: 52, s: 1.1 },
  },
  "jiangpu-park": {
    head: { y: 29, s: 0.8 },
    outfit: { y: 58, s: 0.6 },
    pants: { y: 69, s: 0.6 },
    footwear: { y: 80, s: 0.8 },
    accessory: { y: 50, s: 0.8 },
  },
  "songhe-park": {
    head: { y: 12, s: 1.35 },
    outfit: { y: 50, s: 1.4 },
    pants: { y: 64, s: 0.7 },
    footwear: { y: 83, s: 0.8 },
    accessory: { y: 54, s: 1.25 },
  },
  "heping-park": {
    head: { y: 17, s: 0.7 },
    outfit: { y: 48, s: 1.25 },
    pants: { y: 61, s: 1.15 },
    footwear: { y: 70, s: 1.0 },
    accessory: { y: 50, s: 1.0 },
  },
};

/** Get fit for a park, falling back to the canonical layout */
export function getBuddyFit(parkId: string): BuddyFit {
  return buddyFit[parkId] ?? DEFAULT_FIT;
}
