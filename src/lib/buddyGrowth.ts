// ParkBuddy growth stages
// Growth points come from real nature experiences: visiting parks, staying in
// nature, discovering plants, recording moments. There is no punishment for
// inactive days — the buddy never gets sick or loses progress.

import { currentLang } from "@/store/useLangStore";

export interface BuddyStage {
  id: string;
  name: string;
  /** English stage name (shown when app language is English) */
  nameEn?: string;
  icon: string;
  /** Minimum growth points to reach this stage */
  min: number;
  desc: string;
  /** English stage description */
  descEn?: string;
}

export const BUDDY_STAGES: BuddyStage[] = [
  { id: "seed", name: "小种子", nameEn: "Seed", icon: "🌰", min: 0, desc: "刚刚相遇，一切都在发芽", descEn: "You've just met — everything is beginning to sprout" },
  { id: "sprout", name: "嫩芽", nameEn: "Sprout", icon: "🌱", min: 30, desc: "你们的友谊开始生长", descEn: "Your friendship is starting to grow" },
  { id: "leaf", name: "新叶", nameEn: "New Leaf", icon: "🌿", min: 100, desc: "它在自然里舒展开了", descEn: "It has stretched out in nature" },
  { id: "bloom", name: "绽放", nameEn: "In Bloom", icon: "🌸", min: 250, desc: "陪伴开花结果了", descEn: "Your companionship has burst into bloom" },
  { id: "grove", name: "小树林", nameEn: "Little Grove", icon: "🌳", min: 500, desc: "你们的故事已长成一片绿荫", descEn: "Your story has grown into a canopy of green" },
];

export interface GrowthStageInfo {
  stage: BuddyStage;
  stageIndex: number;
  /** Next stage, null when maxed */
  next: BuddyStage | null;
  /** 0-100 progress toward the next stage */
  progressPct: number;
  /** Points still needed for the next stage */
  pointsToNext: number;
}

/** Resolve a stage's display fields for the current language */
function resolveStage(s: BuddyStage): BuddyStage {
  if (currentLang() !== "en") return s;
  return { ...s, name: s.nameEn ?? s.name, desc: s.descEn ?? s.desc };
}

export function getGrowthStage(points: number): GrowthStageInfo {
  let stageIndex = 0;
  for (let i = 0; i < BUDDY_STAGES.length; i++) {
    if (points >= BUDDY_STAGES[i].min) stageIndex = i;
  }
  const stage = resolveStage(BUDDY_STAGES[stageIndex]);
  const next =
    stageIndex < BUDDY_STAGES.length - 1 ? resolveStage(BUDDY_STAGES[stageIndex + 1]) : null;
  const progressPct = next
    ? Math.min(100, Math.round(((points - stage.min) / (next.min - stage.min)) * 100))
    : 100;
  const pointsToNext = next ? Math.max(0, next.min - points) : 0;
  return { stage, stageIndex, next, progressPct, pointsToNext };
}
