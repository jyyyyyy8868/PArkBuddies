// Visit data aggregation and formatting utilities (for visit diary and reports)

import type { Park, ParkVisitSession } from "../models/types";

/** Format seconds as Chinese duration text */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return "不足1分钟";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}分钟`;
  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;
  return restMinutes > 0 ? `${hours}小时${restMinutes}分钟` : `${hours}小时`;
}

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

/** Parse "YYYY-MM-DD" and format as "12月9日 · 星期二" */
export function formatDateCN(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${m}月${d}日 · 星期${weekday}`;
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
