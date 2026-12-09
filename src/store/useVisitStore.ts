// Park visit tracking store (Zustand)
// Records the user's dwell time in each park: when a periodic heartbeat detects that
// the user is inside a park geofence, the visit session accumulates duration;
// when the user leaves the park / crosses midnight / the app is closed, the session
// is finalized into a ParkVisitSession and persisted to localStorage.

import { create } from "zustand";
import type { CurrentVisit, ParkVisitSession } from "../models/types";

const STORAGE_KEY = "park-buddies-visits";

/** Heartbeat interval (ms), kept in sync with the ParkVisitTracker timer */
export const VISIT_TICK_INTERVAL = 15000;

/**
 * If the in-progress visit state hasn't been updated for longer than this,
 * treat the app as previously closed and finalize the session using lastTickTs
 * (duration won't keep accumulating while the page is closed)
 */
const STALE_CURRENT_VISIT_MS = 30 * 60 * 1000;

/** Sessions shorter than this (seconds) are not recorded (accidental geofence touches) */
const MIN_SESSION_SECONDS = 10;

interface VisitPersistState {
  visits: ParkVisitSession[];
  current: CurrentVisit | null;
}

function loadState(): VisitPersistState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { visits: [], current: null };
    const parsed = JSON.parse(raw);
    return {
      visits: Array.isArray(parsed.visits) ? parsed.visits : [],
      current: parsed.current ?? null,
    };
  } catch {
    return { visits: [], current: null };
  }
}

function saveState(state: VisitPersistState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save visit state:", e);
  }
}

/** Format timestamp as YYYY-MM-DD */
function toDateStr(ts: number): string {
  const d = new Date(ts);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

function generateVisitId(): string {
  return `visit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Finalize an in-progress visit into a session (null if duration is too short) */
function closeSession(current: CurrentVisit, endTs: number): ParkVisitSession | null {
  const durationSeconds = Math.max(0, Math.round((endTs - current.startTs) / 1000));
  if (durationSeconds < MIN_SESSION_SECONDS) return null;
  return {
    id: generateVisitId(),
    parkId: current.parkId,
    date: current.date,
    startTs: current.startTs,
    endTs,
    durationSeconds,
    isDemo: current.isDemo,
  };
}

interface VisitState {
  /** Finalized visit sessions */
  visits: ParkVisitSession[];
  /** In-progress visit (null means not in any park) */
  current: CurrentVisit | null;

  /**
   * Heartbeat tick, called periodically by ParkVisitTracker
   * @param parkId The park the user is currently in, null if not inside any park
   * @param isDemo Whether the current location is a demo location
   */
  tick: (parkId: string | null, isDemo: boolean) => void;
  /** Clear all visit data (used by deleteAllData) */
  clearVisits: () => void;
}

export const useVisitStore = create<VisitState>((set, get) => ({
  visits: [],
  current: null,

  tick: (parkId, isDemo) => {
    const state = get();
    const now = Date.now();
    let visits = state.visits;
    let current: CurrentVisit | null = state.current;

    // Leftover state: in-progress visit too old, the app was closed earlier — finalize by lastTickTs
    if (current && now - current.lastTickTs > STALE_CURRENT_VISIT_MS) {
      const session = closeSession(current, current.lastTickTs);
      if (session) visits = [...visits, session];
      current = null;
    }

    const today = toDateStr(now);

    // Crossed midnight: finalize the previous day's session
    if (current && current.date !== today) {
      const midnight = new Date(now);
      midnight.setHours(0, 0, 0, 0);
      const session = closeSession(current, midnight.getTime());
      if (session) visits = [...visits, session];
      current = null;
    }

    // Left original park (or moved to another park): finalize current session
    if (current && current.parkId !== parkId) {
      const session = closeSession(current, now);
      if (session) visits = [...visits, session];
      current = null;
    }

    if (!current && parkId) {
      // Entered a park: start a new session
      current = { parkId, date: today, startTs: now, lastTickTs: now, isDemo };
    } else if (current) {
      // Still in the park: refresh heartbeat
      current = { ...current, lastTickTs: now, isDemo };
    }

    if (!current && visits === state.visits) return;

    set({ visits, current });
    saveState({ visits, current });
  },

  clearVisits: () => {
    set({ visits: [], current: null });
    saveState({ visits: [], current: null });
  },
}));

// Initialize persisted state
const persisted = loadState();
useVisitStore.setState({ visits: persisted.visits, current: persisted.current });
