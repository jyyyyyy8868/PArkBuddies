// English translation entry shapes for data dictionaries.
// Each dictionary is keyed by the original data id and every field is optional:
// when a field is missing the Chinese original is displayed as fallback.

export interface PlantEn {
  name: string;
  /** clue id → English clue text */
  clues?: Record<string, string>;
  knowledge: string;
  knowledgeSource?: string;
  funFact: string;
  nextObserve: string;
  unlockReward?: string;
  detailedIntro: string;
  habitat?: string;
  uses?: string;
  culturalNote?: string;
}

export interface ParkEn {
  name: string;
  district: string;
  intro: string;
  mapSource?: string;
  dataSource?: string;
  attribution?: string;
}

export interface BuddyEn {
  name: string;
  intro: string;
}
