// Park visit store (Zustand)
// Unified visit model: a visit can be started manually (Home page "开始公园访问")
// or automatically when the geofence heartbeat detects the user inside a park.
// Duration excludes paused segments. Sessions are persisted to localStorage.

import { create } from "zustand";
import type { ActiveVisit, MoodType, ParkVisitSession } from "../models/types";
import { useAppStore } from "./useAppStore";
import { useResearchStore } from "./useResearchStore";

const STORAGE_KEY = "park-buddies-visits";

/** Heartbeat interval (ms), kept in sync with the ParkVisitTracker timer */
export const VISIT_TICK_INTERVAL = 15000;

/**
 * If the active visit hasn't been heartbeaten for longer than this, treat the
 * app as previously closed and finalize the session using lastTickTs.
 */
const STALE_ACTIVE_MS = 30 * 60 * 1000;

/** Auto-end after this many consecutive outside-geofence ticks (2 ticks = ~30s buffer) */
const OUTSIDE_TICKS_TO_END = 2;

/** Sessions shorter than this (seconds) are not recorded (accidental geofence touches) */
const MIN_SESSION_SECONDS = 10;

interface VisitPersistState {
  visits: ParkVisitSession[];
  active: ActiveVisit | null;
}

function loadState(): VisitPersistState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { visits: [], active: null };
    const parsed = JSON.parse(raw);
    return {
      visits: Array.isArray(parsed.visits) ? parsed.visits : [],
      active: parsed.active ?? null,
    };
  } catch {
    return { visits: [], active: null };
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

/** Live duration (ms) of the active visit, excluding paused time */
export function liveVisitMs(active: ActiveVisit, now: number): number {
  return active.accumulatedMs + (active.paused ? 0 : Math.max(0, now - active.segStartTs));
}

/** Count consecutive outside ticks (non-persisted, resets on reload) */
let outsideTicks = 0;

/**
 * After a manual end, suppress geofence auto-start for the same park.
 * Otherwise the heartbeat (15s) immediately re-opens a new visit while the
 * user is still inside the park — they said "stop" and it kept recording.
 * Suppression clears once a tick sees the user outside that park (or in a
 * different one), so walking away and coming back resumes auto-recording.
 */
const MANUAL_END_SUPPRESS_MS = 30 * 60 * 1000;
const SUPPRESS_KEY = "park-buddies-visit-suppress";
let lastManualEnd: { parkId: string; ts: number } | null = (() => {
  try {
    const raw = localStorage.getItem(SUPPRESS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

function setLastManualEnd(parkId: string | null): void {
  lastManualEnd = parkId ? { parkId, ts: Date.now() } : null;
  try {
    if (parkId) localStorage.setItem(SUPPRESS_KEY, JSON.stringify(lastManualEnd));
    else localStorage.removeItem(SUPPRESS_KEY);
  } catch {
    // ignore
  }
}

interface VisitState {
  /** Finalized visit sessions */
  visits: ParkVisitSession[];
  /** In-progress visit (null means no visit running) */
  active: ActiveVisit | null;

  /**
   * Geofence heartbeat, called periodically by ParkVisitTracker.
   * @param parkId Park the user is currently inside, null if outside all parks
   * @param isDemo Whether the current location is demo
   */
  tick: (parkId: string | null, isDemo: boolean) => void;

  /** Start a visit manually (doesn't depend on geofence) */
  startVisit: (parkId: string) => void;
  pauseVisit: () => void;
  resumeVisit: () => void;
  /** Finalize the active visit; returns the session ID (or null if too short) */
  endVisit: () => string | null;
  /** Record mood on the active visit */
  addMood: (mood: MoodType) => void;
  /** Attach a photo (blob ID) to the active visit */
  addVisitPhoto: (blobId: string) => void;

  /** Add mood to a finalized session (visit summary page) */
  addSessionMood: (sessionId: string, mood: MoodType) => void;
  /** Attach a photo to a finalized session (visit summary page) */
  addSessionPhoto: (sessionId: string, blobId: string) => void;

  /** Clear all visit data (used by deleteAllData) */
  clearVisits: () => void;
}

/** Finalize an active visit into a session (null if duration is too short) */
function buildSession(
  active: ActiveVisit,
  now: number,
  endReason: ParkVisitSession["endReason"]
): ParkVisitSession | null {
  const durationSeconds = Math.max(0, Math.round(liveVisitMs(active, now) / 1000));
  if (durationSeconds < MIN_SESSION_SECONDS) return null;

  // Discoveries made during this visit window (same park, after start)
  const app = useAppStore.getState();
  const discoveredCount = app.discoveries.filter(
    (d) => d.parkId === active.parkId && d.discoveredAt >= active.startTs && d.discoveredAt <= now
  ).length;

  // Growth points: time (1 per 5 min, max 12) + mood + photos + discoveries + first-ever park visit
  let growth = Math.min(12, Math.floor(durationSeconds / 300));
  if (active.mood) growth += 2;
  growth += (active.photoBlobIds?.length ?? 0) * 3;
  growth += discoveredCount * 5;
  if (isFirstEverParkVisit(active.parkId)) growth += 10;

  // Track ParkBuddy growth
  if (growth > 0) {
    useAppStore.getState().addGrowth(active.parkId, growth);
  }

  return {
    id: generateVisitId(),
    parkId: active.parkId,
    date: active.date,
    startTs: active.startTs,
    endTs: now,
    durationSeconds,
    isDemo: active.isDemo,
    mood: active.mood,
    photoBlobIds: active.photoBlobIds?.length ? [...active.photoBlobIds] : undefined,
    discoveredCount,
    growthGained: growth,
    endReason,
    manual: active.manual,
  };
}

/** Whether this is the user's first ever session at this park */
function isFirstEverParkVisit(parkId: string): boolean {
  const { visits } = useVisitStore.getState();
  return !visits.some((v) => v.parkId === parkId);
}

export const useVisitStore = create<VisitState>((set, get) => ({
  visits: [],
  active: null,

  tick: (parkId, isDemo) => {
    const state = get();
    const now = Date.now();
    let visits = state.visits;
    let active: ActiveVisit | null = state.active;
    let changed = false;

    const finalize = (endTs: number, endReason: ParkVisitSession["endReason"]) => {
      if (!active) return;
      const endedParkId = active.parkId;
      const session = buildSession(active, endTs, endReason);
      if (session) visits = [...visits, session];
      active = null;
      outsideTicks = 0;
      changed = true;
      useResearchStore.getState().log("visit_end", {
        parkId: endedParkId,
        endReason,
      });
    };

    // Stale leftover: app was closed earlier — finalize using lastTickTs
    if (active && !active.paused && now - active.lastTickTs > STALE_ACTIVE_MS) {
      finalize(active.lastTickTs, "stale");
    }

    if (active) {
      const today = toDateStr(now);
      // Crossed midnight: finalize the previous day's session
      if (active.date !== today) {
        const midnight = new Date(now);
        midnight.setHours(0, 0, 0, 0);
        const session = buildSession(active, midnight.getTime(), "midnight");
        if (session) visits = [...visits, session];
        // Continue as a new visit today if still in the park
        active = {
          ...active,
          date: today,
          startTs: midnight.getTime(),
          lastTickTs: now,
          segStartTs: active.paused ? active.segStartTs : midnight.getTime(),
          accumulatedMs: active.paused ? active.accumulatedMs : 0,
        };
        changed = true;
      }
    }

    // Geofence auto start/end (manual visits are never auto-ended)
    if (active && !active.manual && !active.paused) {
      if (parkId && parkId === active.parkId) {
        outsideTicks = 0;
      } else {
        outsideTicks += 1;
        if (outsideTicks >= OUTSIDE_TICKS_TO_END) {
          finalize(now, "geofence");
        }
      }
    }

    // Auto start when entering a park with no active visit
    if (!active && parkId) {
      // Respect manual-end suppression: don't auto-restart in the same park
      // right after the user ended a visit there
      if (
        lastManualEnd &&
        lastManualEnd.parkId === parkId &&
        now - lastManualEnd.ts < MANUAL_END_SUPPRESS_MS
      ) {
        // suppressed — fall through to heartbeat handling below
      } else {
        setLastManualEnd(null);
        active = {
          parkId,
          date: toDateStr(now),
          startTs: now,
          lastTickTs: now,
          accumulatedMs: 0,
          segStartTs: now,
          paused: false,
          isDemo,
          manual: false,
          photoBlobIds: [],
        };
        outsideTicks = 0;
        changed = true;
        useResearchStore.getState().log("visit_start", { parkId, auto: true });
      }
    } else if (active) {
      // Refresh heartbeat
      active = { ...active, lastTickTs: now };
      changed = true;
    }

    // Clear suppression once the user has entered a different park
    // (parkId null means location unknown — keep suppression)
    if (!active && lastManualEnd && parkId && parkId !== lastManualEnd.parkId) {
      setLastManualEnd(null);
    }

    if (!changed && visits === state.visits) return;

    set({ visits, active });
    saveState({ visits, active });
  },

  startVisit: (parkId) => {
    const state = get();
    if (state.active) return;
    const now = Date.now();
    setLastManualEnd(null); // manual start overrides any suppression
    const active: ActiveVisit = {
      parkId,
      date: toDateStr(now),
      startTs: now,
      lastTickTs: now,
      accumulatedMs: 0,
      segStartTs: now,
      paused: false,
      isDemo: useAppStore.getState().userLocation?.isDemo ?? false,
      manual: true,
      photoBlobIds: [],
    };
    set({ active });
    saveState({ visits: state.visits, active });
    useResearchStore.getState().log("visit_start", { parkId, manual: true });
  },

  pauseVisit: () => {
    const state = get();
    const active = state.active;
    if (!active || active.paused) return;
    const now = Date.now();
    const pausedActive: ActiveVisit = {
      ...active,
      paused: true,
      accumulatedMs: liveVisitMs(active, now),
      lastTickTs: now,
    };
    set({ active: pausedActive });
    saveState({ visits: state.visits, active: pausedActive });
    useResearchStore.getState().log("visit_pause", { parkId: active.parkId });
  },

  resumeVisit: () => {
    const state = get();
    const active = state.active;
    if (!active || !active.paused) return;
    const now = Date.now();
    const resumedActive: ActiveVisit = {
      ...active,
      paused: false,
      segStartTs: now,
      lastTickTs: now,
    };
    set({ active: resumedActive });
    saveState({ visits: state.visits, active: resumedActive });
    useResearchStore.getState().log("visit_resume", { parkId: active.parkId });
  },

  endVisit: () => {
    const state = get();
    const active = state.active;
    if (!active) return null;
    const now = Date.now();
    const session = buildSession(active, now, "manual");
    set({ visits: session ? [...state.visits, session] : state.visits, active: null });
    saveState({ visits: session ? [...state.visits, session] : state.visits, active: null });
    // Suppress geofence auto-restart in this park (user chose to stop)
    setLastManualEnd(active.parkId);
    useResearchStore.getState().log("visit_end", { parkId: active.parkId, endReason: "manual" });
    return session?.id ?? null;
  },

  addMood: (mood) => {
    const state = get();
    if (!state.active) return;
    const active = { ...state.active, mood };
    set({ active });
    saveState({ visits: state.visits, active });
    useResearchStore.getState().log("mood_added", { parkId: active.parkId, mood });
  },

  addVisitPhoto: (blobId) => {
    const state = get();
    if (!state.active) return;
    const active = { ...state.active, photoBlobIds: [...state.active.photoBlobIds, blobId] };
    set({ active });
    saveState({ visits: state.visits, active });
    useResearchStore.getState().log("visit_photo", { parkId: active.parkId, blobId });
  },

  addSessionMood: (sessionId, mood) => {
    const state = get();
    const session = state.visits.find((v) => v.id === sessionId);
    // First-time mood on a finalized session also awards +2 growth
    const awardsGrowth = session !== undefined && !session.mood;
    if (awardsGrowth) {
      useAppStore.getState().addGrowth(session!.parkId, 2);
    }
    const visits = state.visits.map((v) =>
      v.id === sessionId
        ? {
            ...v,
            mood,
            growthGained: awardsGrowth ? (v.growthGained ?? 0) + 2 : v.growthGained,
          }
        : v
    );
    set({ visits });
    saveState({ visits, active: state.active });
    useResearchStore.getState().log("mood_added", { sessionId, mood });
  },

  addSessionPhoto: (sessionId, blobId) => {
    const visits = get().visits.map((v) =>
      v.id === sessionId
        ? { ...v, photoBlobIds: [...(v.photoBlobIds ?? []), blobId] }
        : v
    );
    set({ visits });
    saveState({ visits, active: get().active });
    useResearchStore.getState().log("visit_photo", { sessionId, blobId });
  },

  clearVisits: () => {
    set({ visits: [], active: null });
    saveState({ visits: [], active: null });
  },
}));

// Initialize persisted state
const persisted = loadState();
useVisitStore.setState({ visits: persisted.visits, active: persisted.active });
