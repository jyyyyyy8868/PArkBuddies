// Tip task records store — submitted daily nature tip completions ("小收藏").
// Persisted to localStorage; photos live in IndexedDB via photoStorage.

import { create } from "zustand";
import type { TipAction } from "../lib/natureTips";

export interface TipRecord {
  id: string;
  tipId: string;
  /** Interaction kind of the tip when submitted */
  kind: TipAction;
  /** Submission timestamp */
  ts: number;
  /** Step count for walk tasks */
  steps?: number;
  /** IndexedDB photo blob ID for photo tasks */
  photoBlobId?: string;
  /** Optional one-line feeling note written by the user */
  note?: string;
}

const STORAGE_KEY = "park-buddies-tip-records";

function loadRecords(): TipRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecords(records: TipRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // ignore
  }
}

interface TipState {
  records: TipRecord[];
  addRecord: (record: Omit<TipRecord, "id">) => void;
  clearRecords: () => void;
}

export const useTipStore = create<TipState>((set, get) => ({
  records: loadRecords(),

  addRecord: (record) => {
    const full: TipRecord = {
      ...record,
      id: `tip-rec-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    };
    const records = [...get().records, full];
    saveRecords(records);
    set({ records });
  },

  clearRecords: () => {
    saveRecords([]);
    set({ records: [] });
  },
}));
