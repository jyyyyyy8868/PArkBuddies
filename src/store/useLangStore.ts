// Language state (zh/en) — persisted to localStorage so the choice survives reloads.
import { create } from "zustand";

export type Lang = "zh" | "en";

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** One-key toggle zh ↔ en (also bound to the L keyboard shortcut) */
  toggle: () => void;
}

const STORAGE_KEY = "park-buddies-lang";

function loadLang(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "en" || v === "zh") return v;
  } catch {
    /* ignore */
  }
  return "zh";
}

export const useLangStore = create<LangState>((set, get) => ({
  lang: loadLang(),
  setLang: (l) => {
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
    set({ lang: l });
  },
  toggle: () => get().setLang(get().lang === "zh" ? "en" : "zh"),
}));

/** Non-react accessor for use inside store actions / lib functions */
export function currentLang(): Lang {
  return useLangStore.getState().lang;
}
