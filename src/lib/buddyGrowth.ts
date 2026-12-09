// ParkBuddy growth stages
// Growth points come from real nature experiences: visiting parks, staying in
// nature, discovering plants, recording moments. There is no punishment for
// inactive days — the buddy never gets sick or loses progress.

export interface BuddyStage {
  id: string;
  name: string;
  icon: string;
  /** Minimum growth points to reach this stage */
  min: number;
  desc: string;
}

export const BUDDY_STAGES: BuddyStage[] = [
  { id: "seed", name: "小种子", icon: "🌰", min: 0, desc: "刚刚相遇，一切都在发芽" },
  { id: "sprout", name: "嫩芽", icon: "🌱", min: 30, desc: "你们的友谊开始生长" },
  { id: "leaf", name: "新叶", icon: "🌿", min: 100, desc: "它在自然里舒展开了" },
  { id: "bloom", name: "绽放", icon: "🌸", min: 250, desc: "陪伴开花结果了" },
  { id: "grove", name: "小树林", icon: "🌳", min: 500, desc: "你们的故事已长成一片绿荫" },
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

export function getGrowthStage(points: number): GrowthStageInfo {
  let stageIndex = 0;
  for (let i = 0; i < BUDDY_STAGES.length; i++) {
    if (points >= BUDDY_STAGES[i].min) stageIndex = i;
  }
  const stage = BUDDY_STAGES[stageIndex];
  const next = stageIndex < BUDDY_STAGES.length - 1 ? BUDDY_STAGES[stageIndex + 1] : null;
  const progressPct = next
    ? Math.min(100, Math.round(((points - stage.min) / (next.min - stage.min)) * 100))
    : 100;
  const pointsToNext = next ? Math.max(0, next.min - points) : 0;
  return { stage, stageIndex, next, progressPct, pointsToNext };
}
