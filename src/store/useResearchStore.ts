// User-testing research store (Zustand, localStorage persisted)
// Records anonymous usage events and survey feedback for the second-round
// field user test. Only records when consent is enabled. No fake data is
// ever pre-generated.

import { create } from "zustand";

const STORAGE_KEY = "park-buddies-research";

export type ResearchEventType =
  | "visit_start"
  | "visit_pause"
  | "visit_resume"
  | "visit_end"
  | "summary_viewed"
  | "identify"
  | "tip_shown"
  | "tip_accepted"
  | "tip_completed"
  | "tip_skipped"
  | "survey_submitted"
  | "visit_photo"
  | "mood_added"
  | "ai_chat_message";

export interface ResearchEvent {
  /** Event timestamp */
  ts: number;
  type: ResearchEventType;
  /** Optional context, e.g. { parkId, plantId, tipId } */
  meta?: Record<string, unknown>;
}

export interface SurveyFeedback {
  ts: number;
  /** Answers to the 5-question survey, values 1-5 */
  answers: { q1: number; q2: number; q3: number; q4: number; q5: number };
}

interface PersistState {
  consent: boolean;
  events: ResearchEvent[];
  feedback: SurveyFeedback[];
}

function loadState(): PersistState {
  const defaults: PersistState = { consent: true, events: [], feedback: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      consent: parsed.consent ?? true,
      events: Array.isArray(parsed.events) ? parsed.events : [],
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : [],
    };
  } catch {
    return defaults;
  }
}

function saveState(state: PersistState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save research state:", e);
  }
}

interface ResearchState extends PersistState {
  log: (type: ResearchEventType, meta?: Record<string, unknown>) => void;
  submitSurvey: (answers: SurveyFeedback["answers"]) => void;
  setConsent: (consent: boolean) => void;
  clearResearch: () => void;
}

export const useResearchStore = create<ResearchState>((set, get) => ({
  consent: true,
  events: [],
  feedback: [],

  log: (type, meta) => {
    const { consent, events } = get();
    if (!consent) return;
    const next = [...events, { ts: Date.now(), type, meta }];
    set({ events: next });
    saveState({ consent, events: next, feedback: get().feedback });
  },

  submitSurvey: (answers) => {
    const { consent, events, feedback } = get();
    if (!consent) return;
    const next = [...feedback, { ts: Date.now(), answers }];
    set({ feedback: next });
    saveState({ consent, events, feedback: next });
  },

  setConsent: (consent) => {
    set({ consent });
    saveState({ consent, events: get().events, feedback: get().feedback });
  },

  clearResearch: () => {
    set({ events: [], feedback: [] });
    saveState({ consent: get().consent, events: [], feedback: [] });
  },
}));

// Initialize persisted state
const persisted = loadState();
useResearchStore.setState(persisted);
