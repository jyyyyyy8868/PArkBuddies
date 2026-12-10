// Visit data aggregation and formatting utilities (for visit diary and reports)

import type { Park, ParkVisitSession } from "../models/types";
import { currentLang } from "@/store/useLangStore";

/** Format seconds as a human-readable duration text (zh/en) */
export function formatDuration(seconds: number): string {
  const en = currentLang() === "en";
  if (seconds < 60) return en ? "Under 1 min" : "不足1分钟";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return en ? `${minutes} min` : `${minutes}分钟`;
  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;
  if (en) return restMinutes > 0 ? `${hours} hr ${restMinutes} min` : `${hours} hr`;
  return restMinutes > 0 ? `${hours}小时${restMinutes}分钟` : `${hours}小时`;
}

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];
const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Parse "YYYY-MM-DD" and format as "12月9日 · 星期二" (zh) / "Dec 9 · Tuesday" (en) */
export function formatDateCN(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const weekday = new Date(y, m - 1, d).getDay();
  if (currentLang() === "en") {
    return `${MONTHS_EN[m - 1]} ${d} · ${WEEKDAYS_EN[weekday]}`;
  }
  return `${m}月${d}日 · 星期${WEEKDAYS[weekday]}`;
}

/** Group visits by day (descending), each day aggregates dwell time per park */
export interface DayGroup {
  date: string;
  /** Total dwell time for the day (seconds) */
  daySeconds: number;
  entries: {
    parkId: string;
    park: Park | undefined;
    totalSeconds: number;
    visitCount: number;
    isDemo: boolean;
  }[];
}

export function groupVisitsByDay(visits: ParkVisitSession[], parks: Park[]): DayGroup[] {
  const byDate = new Map<string, ParkVisitSession[]>();
  for (const v of visits) {
    const list = byDate.get(v.date) ?? [];
    list.push(v);
    byDate.set(v.date, list);
  }
  const groups: DayGroup[] = [];
  for (const [date, list] of byDate) {
    const byPark = new Map<string, { totalSeconds: number; visitCount: number; isDemo: boolean }>();
    for (const v of list) {
      const entry = byPark.get(v.parkId) ?? { totalSeconds: 0, visitCount: 0, isDemo: v.isDemo };
      entry.totalSeconds += v.durationSeconds;
      entry.visitCount += 1;
      byPark.set(v.parkId, entry);
    }
    const entries = [...byPark.entries()]
      .map(([parkId, agg]) => ({
        parkId,
        park: parks.find((p) => p.id === parkId),
        ...agg,
      }))
      .sort((a, b) => b.totalSeconds - a.totalSeconds);
    groups.push({
      date,
      daySeconds: entries.reduce((sum, e) => sum + e.totalSeconds, 0),
      entries,
    });
  }
  return groups.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Park dwell time breakdown (descending) */
export interface ParkBreakdown {
  parkId: string;
  park: Park | undefined;
  totalSeconds: number;
  visitCount: number;
  isDemo: boolean;
}

export function sumVisitsByPark(visits: ParkVisitSession[], parks: Park[]): ParkBreakdown[] {
  const byPark = new Map<string, { totalSeconds: number; visitCount: number; isDemo: boolean }>();
  for (const v of visits) {
    const entry = byPark.get(v.parkId) ?? { totalSeconds: 0, visitCount: 0, isDemo: v.isDemo };
    entry.totalSeconds += v.durationSeconds;
    entry.visitCount += 1;
    byPark.set(v.parkId, entry);
  }
  return [...byPark.entries()]
    .map(([parkId, agg]) => ({
      parkId,
      park: parks.find((p) => p.id === parkId),
      ...agg,
    }))
    .sort((a, b) => b.totalSeconds - a.totalSeconds);
}

/** Monthly dwell time (for yearly report trend, 12 values indexed 1-12) */
export function sumVisitsByMonth(visits: ParkVisitSession[], year: string): number[] {
  const months = new Array(13).fill(0);
  for (const v of visits) {
    if (v.date.startsWith(`${year}-`)) {
      const month = Number(v.date.slice(5, 7));
      months[month] += v.durationSeconds;
    }
  }
  return months;
}

/** Today's "YYYY-MM-DD" */
export function todayStr(now = Date.now()): string {
  const d = new Date(now);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}
