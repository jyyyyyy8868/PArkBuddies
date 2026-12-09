// Achievements & milestones — pure computation over existing data.
// No extra storage: unlocked state is derived from visits, discoveries,
// garden items and research events.

import type { GardenItem, ParkVisitSession, UserDiscovery } from "../models/types";
import type { ResearchEvent } from "../store/useResearchStore";

export interface Achievement {
  id: string;
  name: string;
  desc: string;
  icon: string;
  unlocked: boolean;
  /** Current progress value */
  current: number;
  /** Target value (1 for boolean achievements) */
  target: number;
}

interface AchievementInput {
  visits: ParkVisitSession[];
  discoveries: UserDiscovery[];
  gardenItems: GardenItem[];
  researchEvents: ResearchEvent[];
}

function totalSeconds(visits: ParkVisitSession[]): number {
  return visits.reduce((sum, v) => sum + v.durationSeconds, 0);
}

export function computeAchievements({
  visits,
  discoveries,
  researchEvents,
}: AchievementInput): Achievement[] {
  const visitedParks = new Set(visits.map((v) => v.parkId));
  const seconds = totalSeconds(visits);

  return [
    {
      id: "first-visit",
      name: "初次到访",
      desc: "完成第一次公园访问",
      icon: "👣",
      unlocked: visits.length >= 1,
      current: Math.min(visits.length, 1),
      target: 1,
    },
    {
      id: "regular",
      name: "公园常客",
      desc: "累计到访 5 次公园",
      icon: "🎒",
      unlocked: visits.length >= 5,
      current: visits.length,
      target: 5,
    },
    {
      id: "park-explorer",
      name: "公园探索家",
      desc: "探索过 3 个不同的公园",
      icon: "🧭",
      unlocked: visitedParks.size >= 3,
      current: visitedParks.size,
      target: 3,
    },
    {
      id: "nature-hour",
      name: "自然一小时",
      desc: "在自然环境中累计度过 1 小时",
      icon: "⏳",
      unlocked: seconds >= 3600,
      current: Math.min(seconds, 3600),
      target: 3600,
    },
    {
      id: "nature-halfday",
      name: "自然半日",
      desc: "在自然环境中累计度过 4 小时",
      icon: "🌅",
      unlocked: seconds >= 4 * 3600,
      current: Math.min(seconds, 4 * 3600),
      target: 4 * 3600,
    },
    {
      id: "plant-rookie",
      name: "植物新手",
      desc: "发现第一种植物",
      icon: "🌱",
      unlocked: discoveries.length >= 1,
      current: Math.min(discoveries.length, 1),
      target: 1,
    },
    {
      id: "plant-observer",
      name: "植物观察员",
      desc: "发现 10 种不同的植物",
      icon: "🔎",
      unlocked: new Set(discoveries.map((d) => d.plantId)).size >= 10,
      current: new Set(discoveries.map((d) => d.plantId)).size,
      target: 10,
    },
    {
      id: "mood-keeper",
      name: "心情收藏家",
      desc: "为一次访问记录过心情",
      icon: "😊",
      unlocked: visits.some((v) => v.mood),
      current: visits.some((v) => v.mood) ? 1 : 0,
      target: 1,
    },
    {
      id: "photo-memory",
      name: "自然瞬间",
      desc: "为一次访问或发现记录过照片",
      icon: "📷",
      unlocked:
        visits.some((v) => (v.photoBlobIds?.length ?? 0) > 0) || discoveries.length > 0,
      current:
        visits.some((v) => (v.photoBlobIds?.length ?? 0) > 0) || discoveries.length > 0 ? 1 : 0,
      target: 1,
    },
    {
      id: "season-watcher",
      name: "季节观察者",
      desc: "接受过一次季节自然提示",
      icon: "🍂",
      unlocked: researchEvents.some(
        (e) => e.type === "tip_accepted" && e.meta?.seasonal === true
      ),
      current: researchEvents.some(
        (e) => e.type === "tip_accepted" && e.meta?.seasonal === true
      )
        ? 1
        : 0,
      target: 1,
    },
  ];
}
