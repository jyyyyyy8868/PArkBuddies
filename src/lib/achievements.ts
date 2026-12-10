// Achievements & milestones — pure computation over existing data.
// No extra storage: unlocked state is derived from visits, discoveries,
// garden items and research events.

import type { GardenItem, ParkVisitSession, UserDiscovery } from "../models/types";
import type { ResearchEvent } from "../store/useResearchStore";
import { currentLang } from "@/store/useLangStore";
import { formatDuration } from "./visitUtils";

export type AchievementCategory = "footprint" | "time" | "moment" | "curiosity";

export const ACHIEVEMENT_CATEGORY_META: Record<
  AchievementCategory,
  { label: string; icon: string; hint: string; labelEn?: string; hintEn?: string }
> = {
  footprint: { label: "探索足迹", icon: "🚶", hint: "你去过的地方", labelEn: "Explorer's Footprints", hintEn: "Places you've been" },
  time: { label: "自然陪伴", icon: "⏳", hint: "你度过的时间", labelEn: "Time in Nature", hintEn: "Moments you've spent" },
  moment: { label: "记录瞬间", icon: "📷", hint: "你留下的痕迹", labelEn: "Captured Moments", hintEn: "Traces you've left" },
  curiosity: { label: "好奇心", icon: "🔍", hint: "你注意到的小事", labelEn: "Curiosity", hintEn: "Little things you've noticed" },
};

export interface Achievement {
  id: string;
  name: string;
  desc: string;
  icon: string;
  category: AchievementCategory;
  unlocked: boolean;
  /** Current progress value */
  current: number;
  /** Target value (1 for boolean achievements) */
  target: number;
  /** Human-readable progress text, e.g. "2/5 次" or "45分钟/1小时" */
  progressLabel: string;
}

interface AchievementInput {
  visits: ParkVisitSession[];
  discoveries: UserDiscovery[];
  gardenItems: GardenItem[];
  researchEvents: ResearchEvent[];
}

function fmtCount(cur: number, target: number, unit = "次", unitEn = "times"): string {
  const u = currentLang() === "en" ? unitEn : unit;
  return `${cur}/${target} ${u}`;
}

function fmtTime(cur: number, target: number): string {
  return `${formatDuration(cur)} / ${formatDuration(target)}`;
}

export function computeAchievements({
  visits,
  discoveries,
  researchEvents,
}: AchievementInput): Achievement[] {
  const en = currentLang() === "en";
  const t = (zh: string, enStr: string) => (en ? enStr : zh);
  const visitedParks = new Set(visits.map((v) => v.parkId));
  const seconds = visits.reduce((sum, v) => sum + v.durationSeconds, 0);
  const moodVisits = visits.filter((v) => v.mood).length;
  const photoCount = visits.reduce((sum, v) => sum + (v.photoBlobIds?.length ?? 0), 0);
  const tipCompleted = researchEvents.filter((e) => e.type === "tip_completed").length;
  const tipAcceptedSeasonal = researchEvents.some(
    (e) => e.type === "tip_accepted" && e.meta?.seasonal === true
  );
  const hasEarlyVisit = visits.some((v) => new Date(v.startTs).getHours() < 8);
  const hasSunsetVisit = visits.some((v) => new Date(v.startTs).getHours() >= 17);
  const hasLongStay = visits.some((v) => v.durationSeconds >= 2 * 3600);
  const plantKinds = new Set(discoveries.map((d) => d.plantId)).size;

  return [
    // ---- 探索足迹 ----
    {
      id: "first-visit",
      name: t("初次到访", "First Visit"),
      desc: t("完成第一次公园访问", "Complete your first park visit"),
      icon: "👣",
      category: "footprint",
      unlocked: visits.length >= 1,
      current: Math.min(visits.length, 1),
      target: 1,
      progressLabel: fmtCount(Math.min(visits.length, 1), 1),
    },
    {
      id: "regular",
      name: t("公园常客", "Park Regular"),
      desc: t("累计到访 5 次公园", "Visit parks 5 times in total"),
      icon: "🎒",
      category: "footprint",
      unlocked: visits.length >= 5,
      current: visits.length,
      target: 5,
      progressLabel: fmtCount(visits.length, 5),
    },
    {
      id: "visit-10",
      name: t("老朋友", "Old Friend"),
      desc: t("累计到访 10 次公园", "Visit parks 10 times in total"),
      icon: "🌳",
      category: "footprint",
      unlocked: visits.length >= 10,
      current: visits.length,
      target: 10,
      progressLabel: fmtCount(visits.length, 10),
    },
    {
      id: "park-explorer",
      name: t("公园探索家", "Park Explorer"),
      desc: t("探索过 3 个不同的公园", "Explore 3 different parks"),
      icon: "🧭",
      category: "footprint",
      unlocked: visitedParks.size >= 3,
      current: visitedParks.size,
      target: 3,
      progressLabel: fmtCount(visitedParks.size, 3, "个", "parks"),
    },
    {
      id: "park-collector",
      name: t("公园收藏家", "Park Collector"),
      desc: t("探索过 5 个不同的公园", "Explore 5 different parks"),
      icon: "🗺️",
      category: "footprint",
      unlocked: visitedParks.size >= 5,
      current: visitedParks.size,
      target: 5,
      progressLabel: fmtCount(visitedParks.size, 5, "个", "parks"),
    },
    // ---- 自然陪伴 ----
    {
      id: "nature-hour",
      name: t("自然一小时", "An Hour in Nature"),
      desc: t("在自然环境中累计度过 1 小时", "Spend 1 hour in nature in total"),
      icon: "⏳",
      category: "time",
      unlocked: seconds >= 3600,
      current: Math.min(seconds, 3600),
      target: 3600,
      progressLabel: fmtTime(seconds, 3600),
    },
    {
      id: "nature-halfday",
      name: t("自然半日", "Half a Day in Nature"),
      desc: t("在自然环境中累计度过 4 小时", "Spend 4 hours in nature in total"),
      icon: "🌅",
      category: "time",
      unlocked: seconds >= 4 * 3600,
      current: Math.min(seconds, 4 * 3600),
      target: 4 * 3600,
      progressLabel: fmtTime(seconds, 4 * 3600),
    },
    {
      id: "nature-day",
      name: t("自然满日", "A Full Day in Nature"),
      desc: t("在自然环境中累计度过 8 小时", "Spend 8 hours in nature in total"),
      icon: "🌞",
      category: "time",
      unlocked: seconds >= 8 * 3600,
      current: Math.min(seconds, 8 * 3600),
      target: 8 * 3600,
      progressLabel: fmtTime(seconds, 8 * 3600),
    },
    {
      id: "long-stay",
      name: t("沉浸时刻", "Immersed Moment"),
      desc: t("一次在公园停留 2 小时以上", "Stay in a park for more than 2 hours at once"),
      icon: "🧘",
      category: "time",
      unlocked: hasLongStay,
      current: hasLongStay ? 1 : 0,
      target: 1,
      progressLabel: hasLongStay ? "1/1" : "0/1",
    },
    {
      id: "early-bird",
      name: t("早起的鸟儿", "Early Bird"),
      desc: t("在早上 8 点前到访过公园", "Visit a park before 8 in the morning"),
      icon: "🐦",
      category: "time",
      unlocked: hasEarlyVisit,
      current: hasEarlyVisit ? 1 : 0,
      target: 1,
      progressLabel: hasEarlyVisit ? "1/1" : "0/1",
    },
    {
      id: "sunset-walker",
      name: t("黄昏漫步者", "Sunset Stroller"),
      desc: t("在傍晚 5 点后到访过公园", "Visit a park after 5 in the evening"),
      icon: "🌆",
      category: "time",
      unlocked: hasSunsetVisit,
      current: hasSunsetVisit ? 1 : 0,
      target: 1,
      progressLabel: hasSunsetVisit ? "1/1" : "0/1",
    },
    // ---- 记录瞬间 ----
    {
      id: "plant-rookie",
      name: t("植物新手", "Plant Rookie"),
      desc: t("发现第一种植物", "Discover your first plant species"),
      icon: "🌱",
      category: "moment",
      unlocked: discoveries.length >= 1,
      current: Math.min(discoveries.length, 1),
      target: 1,
      progressLabel: fmtCount(Math.min(discoveries.length, 1), 1, "种", "species"),
    },
    {
      id: "plant-observer",
      name: t("植物观察员", "Plant Observer"),
      desc: t("发现 10 种不同的植物", "Discover 10 different plant species"),
      icon: "🔎",
      category: "moment",
      unlocked: plantKinds >= 10,
      current: plantKinds,
      target: 10,
      progressLabel: fmtCount(plantKinds, 10, "种", "species"),
    },
    {
      id: "mood-keeper",
      name: t("心情收藏家", "Mood Collector"),
      desc: t("为一次访问记录过心情", "Record a mood for a visit"),
      icon: "😊",
      category: "moment",
      unlocked: moodVisits >= 1,
      current: moodVisits,
      target: 1,
      progressLabel: fmtCount(moodVisits, 1),
    },
    {
      id: "mood-diary",
      name: t("心情日记", "Mood Diary"),
      desc: t("为 3 次访问记录过心情", "Record moods for 3 visits"),
      icon: "📔",
      category: "moment",
      unlocked: moodVisits >= 3,
      current: moodVisits,
      target: 3,
      progressLabel: fmtCount(moodVisits, 3),
    },
    {
      id: "photo-memory",
      name: t("自然瞬间", "Nature Moment"),
      desc: t("为一次访问记录过照片", "Add a photo to a visit"),
      icon: "📷",
      category: "moment",
      unlocked:
        photoCount >= 1 ||
        visits.some((v) => (v.photoBlobIds?.length ?? 0) > 0),
      current: photoCount,
      target: 1,
      progressLabel: fmtCount(photoCount, 1, "张", "photos"),
    },
    {
      id: "photographer",
      name: t("光影收藏家", "Light Collector"),
      desc: t("累计记录 3 张访问照片", "Capture 3 visit photos in total"),
      icon: "📸",
      category: "moment",
      unlocked: photoCount >= 3,
      current: photoCount,
      target: 3,
      progressLabel: fmtCount(photoCount, 3, "张", "photos"),
    },
    // ---- 好奇心 ----
    {
      id: "season-watcher",
      name: t("季节观察者", "Season Watcher"),
      desc: t("接受过一次季节自然提示", "Accept a seasonal nature tip"),
      icon: "🍂",
      category: "curiosity",
      unlocked: tipAcceptedSeasonal,
      current: tipAcceptedSeasonal ? 1 : 0,
      target: 1,
      progressLabel: tipAcceptedSeasonal ? "1/1" : "0/1",
    },
    {
      id: "tip-finder",
      name: t("小发现猎人", "Little Discovery Hunter"),
      desc: t("完成 3 次每日小发现任务", "Complete 3 daily discovery tasks"),
      icon: "🎯",
      category: "curiosity",
      unlocked: tipCompleted >= 3,
      current: tipCompleted,
      target: 3,
      progressLabel: fmtCount(tipCompleted, 3),
    },
  ];
}
