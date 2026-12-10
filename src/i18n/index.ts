// ParkBuddies lightweight i18n core.
//
// Two complementary mechanisms:
// 1. Inline pairs for UI strings:  tr("开始公园访问", "Start Park Visit")
//    - tr()        : non-react (store actions, lib functions) — reads currentLang()
//    - useTr()     : react hook, stable callback keyed to lang
// 2. id-keyed dictionaries for data content (parks/plants/buddies):
//    trPark/trPlant/trBuddy return lang-aware copies; missing fields fall back to zh.
//
// Hooks:
//    const lang = useLang();           // "zh" | "en"
//    const tr = useTr();               // (zh, en) => string
//    const parks = useParks();         // translated Park[] from useAppStore
//    const park  = useParkById(id);    // translated single park

import { useCallback, useMemo } from "react";
import { useLangStore, currentLang, type Lang } from "@/store/useLangStore";
import { useAppStore } from "@/store/useAppStore";
import type { Park, PlantDiscovery, Buddy, GameItem } from "@/models/types";

import { parksEn as parksEnParks, plantsEn as plantsEnParks, buddiesEn as buddiesEnParks } from "./dictParks";
import { parksEn as parksEnY1, plantsEn as plantsEnY1, buddiesEn as buddiesEnY1 } from "./dictYangpu1";
import { parksEn as parksEnY2, plantsEn as plantsEnY2, buddiesEn as buddiesEnY2 } from "./dictYangpu2";
import { parksEn as parksEnY3, plantsEn as plantsEnY3, buddiesEn as buddiesEnY3 } from "./dictYangpu3";
import { parksEn as parksEnY4, plantsEn as plantsEnY4, buddiesEn as buddiesEnY4 } from "./dictYangpu4";
import type { PlantEn, ParkEn, BuddyEn } from "./types";

// ---------------------------------------------------------------------------
// Merged dictionaries
// ---------------------------------------------------------------------------
const PLANTS_EN: Record<string, PlantEn> = {
  ...plantsEnParks,
  ...plantsEnY1,
  ...plantsEnY2,
  ...plantsEnY3,
  ...plantsEnY4,
};
const PARKS_EN: Record<string, ParkEn> = {
  ...parksEnParks,
  ...parksEnY1,
  ...parksEnY2,
  ...parksEnY3,
  ...parksEnY4,
};
const BUDDIES_EN: Record<string, BuddyEn> = {
  ...buddiesEnParks,
  ...buddiesEnY1,
  ...buddiesEnY2,
  ...buddiesEnY3,
  ...buddiesEnY4,
};

// ---------------------------------------------------------------------------
// Inline string helpers
// ---------------------------------------------------------------------------

/** Non-react inline translation (store actions, lib functions, event handlers). */
export function tr(zh: string, en: string): string {
  return currentLang() === "en" ? en : zh;
}

/** React hook: returns a stable translate callback for the current language. */
export function useTr() {
  const lang = useLangStore((s) => s.lang);
  return useCallback((zh: string, en: string) => (lang === "en" ? en : zh), [lang]);
}

/** Current language as a reactive hook. */
export function useLang(): Lang {
  return useLangStore((s) => s.lang);
}

// ---------------------------------------------------------------------------
// Data translators (id-keyed dictionaries, zh fallback)
// ---------------------------------------------------------------------------

export function trPlant(p: PlantDiscovery, lang: Lang): PlantDiscovery {
  if (lang !== "en") return p;
  const e = PLANTS_EN[p.id];
  if (!e) return p;
  return {
    ...p,
    name: e.name ?? p.name,
    clues: e.clues
      ? p.clues.map((c) => ({ ...c, text: e.clues![c.id] ?? c.text }))
      : p.clues,
    knowledge: e.knowledge ?? p.knowledge,
    knowledgeSource: e.knowledgeSource ?? p.knowledgeSource,
    funFact: e.funFact ?? p.funFact,
    nextObserve: e.nextObserve ?? p.nextObserve,
    unlockReward: e.unlockReward ?? p.unlockReward,
    detailedIntro: e.detailedIntro ?? p.detailedIntro,
    habitat: e.habitat ?? p.habitat,
    uses: e.uses ?? p.uses,
    culturalNote: e.culturalNote ?? p.culturalNote,
  };
}

export function trBuddy(b: Buddy, lang: Lang): Buddy {
  if (lang !== "en") return b;
  const e = BUDDIES_EN[b.id] ?? BUDDIES_EN[b.parkId];
  if (!e) return b;
  return { ...b, name: e.name ?? b.name, intro: e.intro ?? b.intro };
}

export function trPark(p: Park, lang: Lang): Park {
  if (lang !== "en") return p;
  const e = PARKS_EN[p.id];
  const buddy = trBuddy(p.buddy, lang);
  const plants = p.plants.map((pl) => trPlant(pl, lang));
  return {
    ...p,
    name: e?.name ?? p.name,
    district: e?.district ?? p.district,
    intro: e?.intro ?? p.intro,
    mapSource: e?.mapSource ?? p.mapSource,
    dataSource: e?.dataSource ?? p.dataSource,
    attribution: e?.attribution ?? p.attribution,
    buddy,
    plants,
  };
}

/** GameItem names/descriptions derive from plant data — translate via the plant dict. */
export function trGameItem(g: GameItem, lang: Lang): GameItem {
  if (lang !== "en") return g;
  const e = PLANTS_EN[g.id];
  if (!e) return g;
  return {
    ...g,
    name: e.name ?? g.name,
    description: g.description ? (e.unlockReward ?? `A natural gift from ${e.name}`) : g.description,
  };
}

// ---------------------------------------------------------------------------
// Store-backed translated hooks
// ---------------------------------------------------------------------------

/** Translated parks list (from useAppStore.parks). */
export function useParks(): Park[] {
  const parks = useAppStore((s) => s.parks);
  const lang = useLangStore((s) => s.lang);
  return useMemo(() => parks.map((p) => trPark(p, lang)), [parks, lang]);
}

/** Translated single park by id. */
export function useParkById(id: string | undefined): Park | undefined {
  const park = useAppStore((s) => (id ? s.parks.find((p) => p.id === id) : undefined));
  const lang = useLangStore((s) => s.lang);
  return useMemo(() => (park ? trPark(park, lang) : undefined), [park, lang]);
}
