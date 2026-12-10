// Park Buddies global state management (Zustand)
// Manage user profiles, discovery records, garden items, location state, buddy characters
// Structured data persisted to localStorage, photos stored in IndexedDB

import { create } from "zustand";
import type {
  GardenItem,
  LocationResult,
  Park,
  UserDiscovery,
  UserProfile,
  VerificationResult,
  BuddyState,
  BuddyCharacter,
  GameItem,
  FeedResult,
  PlantDiscovery,
} from "../models/types";
import { dataStorage, locationService } from "../services/serviceFactory";
import { clearAllPhotos } from "../services/photoStorage";
import { useVisitStore } from "./useVisitStore";
import { useResearchStore } from "./useResearchStore";
import { useTipStore } from "./useTipStore";
import { getItemProperty, rarityToItemType } from "../data/itemProperties";
import { currentLang } from "./useLangStore";

const STORAGE_KEY = "park-buddies-state";

interface PersistState {
  user: UserProfile;
  discoveries: UserDiscovery[];
  gardenItems: GardenItem[];
  characters: BuddyCharacter[];
  /** Food inventory: plantId → count (consumable) */
  foodInventory: Record<string, number>;
  /** ParkBuddy growth points per park (derived from real nature experiences) */
  growthPoints: Record<string, number>;
}

function loadState(): PersistState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      user: parsed.user,
      discoveries: parsed.discoveries ?? [],
      gardenItems: parsed.gardenItems ?? [],
      // Normalize characters: saves created before the dress-up system lack
      // equipped ids — missing fields would crash every equip interaction
      characters: (parsed.characters ?? []).map(
        (c: Partial<BuddyCharacter>) => ({
          ...c,
          parkId: c.parkId,
          hunger: typeof c.hunger === "number" ? c.hunger : 80,
          lastFedAt: c.lastFedAt ?? 0,
          equippedClothingIds: Array.isArray(c.equippedClothingIds)
            ? c.equippedClothingIds
            : [],
          equippedDecorationIds: Array.isArray(c.equippedDecorationIds)
            ? c.equippedDecorationIds
            : [],
        })
      ) as BuddyCharacter[],
      foodInventory: parsed.foodInventory ?? {},
      growthPoints: parsed.growthPoints ?? {},
    };
  } catch {
    return null;
  }
}

/**
 * Persist app state. growthPoints is read from the live store so callers
 * don't need to pass it through every action.
 */
function saveState(
  state: Omit<PersistState, "growthPoints">
): void {
  try {
    const growthPoints = useAppStore.getState().growthPoints ?? {};
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, growthPoints })
    );
  } catch (e) {
    console.error("Failed to save state:", e);
  }
}

function generateUserId(): string {
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const DEFAULT_NICKNAMES_ZH = ["公园漫步者", "植物观察者", "拾叶人", "自然探索家", "花园园丁"];
const DEFAULT_NICKNAMES_EN = ["Park Walker", "Plant Observer", "Leaf Collector", "Nature Explorer", "Garden Gardener"];

function pickNickname(): string {
  const pool = currentLang() === "en" ? DEFAULT_NICKNAMES_EN : DEFAULT_NICKNAMES_ZH;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ===========================================================================
// Decoration buddy game helper functions
// ===========================================================================

/** Hunger decay per hour */
const HUNGER_DECAY_PER_HOUR = 8;

/** Create a new character */
function createNewCharacter(parkId: string): BuddyCharacter {
  return {
    parkId,
    hunger: 80,
    lastFedAt: Date.now(),
    equippedClothingIds: [],
    equippedDecorationIds: [],
  };
}

/** Hunger decay calculation */
function decayHunger(character: BuddyCharacter): BuddyCharacter {
  const now = Date.now();
  const hoursPassed = (now - character.lastFedAt) / (1000 * 60 * 60);
  if (hoursPassed < 1 || character.lastFedAt === 0) return character;
  const decay = Math.floor(hoursPassed * HUNGER_DECAY_PER_HOUR);
  return { ...character, hunger: Math.max(0, character.hunger - decay) };
}

/** Derive game item from plant data */
function deriveGameItem(plant: PlantDiscovery, themeColor: string): GameItem {
  const props = getItemProperty(plant.id);
  const itemType = rarityToItemType(props.rarity);
  return {
    id: plant.id,
    parkId: plant.parkId,
    name: plant.name,
    description:
      plant.unlockReward ||
      (currentLang() === "en" ? `A natural gift from ${plant.name}` : `来自${plant.name}的自然礼物`),
    type: itemType,
    rarity: props.rarity,
    iconSvg: plant.itemIconSvg || plant.fullSvg,
    themeColor,
    satiety: props.satiety,
    clothingSlot: props.clothingSlot,
    decorationSlot: props.decorationSlot,
    decorationSvg: props.decorationSvg,
  };
}

interface AppState {
  // Data
  parks: Park[];
  user: UserProfile;
  discoveries: UserDiscovery[];
  gardenItems: GardenItem[];
  characters: BuddyCharacter[];
  foodInventory: Record<string, number>;
  /** ParkBuddy growth points per park */
  growthPoints: Record<string, number>;
  userLocation: LocationResult | null;
  locationRequested: boolean;
  locationLoading: boolean;

  // Initialization
  initStore: () => void;

  // User
  setNickname: (nickname: string) => void;

  // Location
  requestLocation: () => Promise<void>;
  clearLocation: () => void;
  setSimulatedLocation: (lng: number, lat: number, parkName?: string) => void;
  checkInPark: (parkId: string) => { inRange: boolean; buddyJustUnlocked: boolean };
  getNearbyParks: (limit?: number) => { park: Park; distance: number }[];

  // Discovery records
  recordDiscovery: (
    parkId: string,
    plantId: string,
    verificationResult: VerificationResult,
    photoBlobId: string
  ) => { isFirstDiscovery: boolean; buddyJustUnlocked: boolean };
  isPlantDiscovered: (parkId: string, plantId: string) => boolean;
  getDiscoveredPlantIds: (parkId: string) => string[];
  getDiscoveryCount: (parkId: string) => number;

  // Buddy
  getBuddyState: (parkId: string) => BuddyState;

  // ParkBuddy growth
  /** Add growth points to a park's buddy (real nature experiences, no punishments) */
  addGrowth: (parkId: string, points: number) => void;
  /** Get total growth points for a park */
  getGrowthPoints: (parkId: string) => number;

  // Garden
  getGardenItemsForPark: (parkId: string) => GardenItem[];
  getUnlockedBuddyParks: () => string[];
  getRecentGardenChange: () => GardenItem | null;

  // Decoration buddy game
  /** Get character state (including hunger decay) */
  getCharacter: (parkId: string) => BuddyCharacter | null;
  /** Feed (consume 1 food, increase fullness) */
  feedBuddy: (parkId: string, foodItemId: string) => FeedResult;
  /** Equip/unequip clothing */
  toggleEquipClothing: (parkId: string, itemId: string) => { equipped: boolean };
  /** Equip/unequip decoration */
  toggleEquipDecoration: (parkId: string, itemId: string) => { equipped: boolean };
  /** Get all unlocked items */
  getUnlockedItems: () => GameItem[];
  /** Get unlocked items for a specific park */
  getUnlockedItemsForPark: (parkId: string) => GameItem[];
  /** Get food inventory (with count) */
  getFoodStock: () => { item: GameItem; count: number }[];
  /** Get unlocked clothing items */
  getUnlockedClothing: () => GameItem[];
  /** Get unlocked decoration items */
  getUnlockedDecorations: () => GameItem[];

  /** Demo helper: unlock every buddy, plant item and stock some food at once.
   *  Returns the number of newly unlocked entries. */
  unlockAllContent: () => number;

  // Statistics
  getStats: () => {
    visitedParks: number;
    discoveredPlants: number;
    unlockedBuddies: number;
    totalItems: number;
  };

  // Data cleanup
  deleteAllData: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  parks: [],
  user: { id: "", nickname: "", createdAt: 0 },
  discoveries: [],
  gardenItems: [],
  characters: [],
  foodInventory: {},
  growthPoints: {},
  userLocation: null,
  locationRequested: false,
  locationLoading: false,

  initStore: () => {
    const parks = dataStorage.getParks();
    const saved = loadState();
    if (saved && saved.user.id) {
      // Backward compatible: create characters for unlocked buddies missing character records
      const existingCharacters = saved.characters ?? [];
      const unlockedBuddyParks = (saved.gardenItems ?? [])
        .filter((g) => g.sourceType === "buddy")
        .map((g) => g.parkId);
      const existingParkIds = new Set(existingCharacters.map((c) => c.parkId));
      const missingCharacters = unlockedBuddyParks
        .filter((parkId) => !existingParkIds.has(parkId))
        .map((parkId) => createNewCharacter(parkId));

      // Backward compatible with old character data format (mood/exp → hunger)
      const migratedCharacters = [...existingCharacters, ...missingCharacters].map((c) => {
        if (c.hunger === undefined) {
          return createNewCharacter(c.parkId);
        }
        return c;
      });

      // Backward compatible with old food inventory: initialize 1 food for discovered common plants with no record
      const foodInv = { ...saved.foodInventory };
      const plantItems = (saved.gardenItems ?? []).filter(
        (g) => g.sourceType === "plant"
      );
      for (const gi of plantItems) {
        const plant = parks.find((p) => p.id === gi.parkId)?.plants.find((p) => p.id === gi.sourceId);
        if (plant) {
          const props = getItemProperty(plant.id);
          if (props.rarity === "common" && foodInv[plant.id] === undefined) {
            foodInv[plant.id] = 1;
          }
        }
      }

      set({
        parks,
        user: saved.user,
        discoveries: saved.discoveries ?? [],
        gardenItems: saved.gardenItems ?? [],
        characters: migratedCharacters,
        foodInventory: foodInv,
        growthPoints: saved.growthPoints ?? {},
      });
      saveState({
        user: saved.user,
        discoveries: saved.discoveries ?? [],
        gardenItems: saved.gardenItems ?? [],
        characters: migratedCharacters,
        foodInventory: foodInv,
      });
    } else {
      const newUser: UserProfile = {
        id: generateUserId(),
        nickname: pickNickname(),
        createdAt: Date.now(),
      };
      set({ parks, user: newUser });
      saveState({ user: newUser, discoveries: [], gardenItems: [], characters: [], foodInventory: {} });
    }
  },

  setNickname: (nickname: string) => {
    const state = get();
    const updatedUser = { ...state.user, nickname };
    set({ user: updatedUser });
    saveState({
      user: updatedUser,
      discoveries: state.discoveries,
      gardenItems: state.gardenItems,
      characters: state.characters,
      foodInventory: state.foodInventory,
    });
  },

  requestLocation: async () => {
    set({ locationLoading: true, locationRequested: true });
    try {
      const loc = await locationService.getLocation();
      set({ userLocation: loc, locationLoading: false });
    } catch {
      set({ userLocation: null, locationLoading: false });
    }
  },

  clearLocation: () => {
    set({ userLocation: null, locationRequested: false });
  },

  setSimulatedLocation: (lng, lat, parkName) => {
    set({
      userLocation: { lng, lat, accuracy: 50, isDemo: true },
      locationRequested: true,
      locationLoading: false,
    });
    if (parkName) {
      console.log(`Simulated location set to: ${parkName} (${lng},${lat})`);
    }
  },

  checkInPark: (parkId) => {
    const state = get();
    const park = state.parks.find((p) => p.id === parkId);
    if (!park || !state.userLocation) {
      return { inRange: false, buddyJustUnlocked: false };
    }

    const inRange = locationService.isInParkRange(
      state.userLocation.lng,
      state.userLocation.lat,
      park
    );

    if (!inRange) {
      return { inRange: false, buddyJustUnlocked: false };
    }

    const buddyAlreadyUnlocked = state.gardenItems.some(
      (g) => g.sourceType === "buddy" && g.sourceId === parkId
    );

    if (buddyAlreadyUnlocked) {
      return { inRange: true, buddyJustUnlocked: false };
    }

    // Unlock buddy + create buddy character
    const buddyItem: GardenItem = {
      id: `garden-buddy-checkin-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      userId: state.user.id,
      sourceType: "buddy",
      sourceId: parkId,
      parkId,
      unlockedAt: Date.now(),
      isDemo: state.userLocation.isDemo,
    };

    const newGardenItems = [...state.gardenItems, buddyItem];
    const newCharacter = createNewCharacter(parkId);
    const newCharacters = [...state.characters, newCharacter];

    set({ gardenItems: newGardenItems, characters: newCharacters });
    saveState({
      user: state.user,
      discoveries: state.discoveries,
      gardenItems: newGardenItems,
      characters: newCharacters,
      foodInventory: state.foodInventory,
    });

    return { inRange: true, buddyJustUnlocked: true };
  },

  getNearbyParks: (limit = 5) => {
    const state = get();
    if (!state.userLocation || state.parks.length === 0) return [];
    return state.parks
      .map((park) => ({
        park,
        distance: locationService.getDistance(
          state.userLocation!.lng,
          state.userLocation!.lat,
          park.lng,
          park.lat
        ),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, limit);
  },

  recordDiscovery: (parkId, plantId, verificationResult, photoBlobId) => {
    const state = get();
    const isDemo = verificationResult.isDemo;

    const existing = state.discoveries.find(
      (d) => d.parkId === parkId && d.plantId === plantId
    );
    const isFirstDiscovery = !existing;

    let newDiscoveries = state.discoveries;
    if (isFirstDiscovery) {
      const newDiscovery: UserDiscovery = {
        id: `disc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        userId: state.user.id,
        parkId,
        plantId,
        verificationResult,
        photoBlobId,
        discoveredAt: Date.now(),
        isDemo,
      };
      newDiscoveries = [...state.discoveries, newDiscovery];
    }

    let newGardenItems = state.gardenItems;
    let newCharacters = state.characters;
    let newFoodInv = { ...state.foodInventory };
    let buddyJustUnlocked = false;

    if (isFirstDiscovery) {
      // Record plant unlock
      const plantGardenItem: GardenItem = {
        id: `garden-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        userId: state.user.id,
        sourceType: "plant",
        sourceId: plantId,
        parkId,
        unlockedAt: Date.now(),
        isDemo,
      };
      newGardenItems = [...newGardenItems, plantGardenItem];

      // Handle items based on rarity
      const park = state.parks.find((p) => p.id === parkId);
      const plant = park?.plants.find((p) => p.id === plantId);
      if (plant) {
        const props = getItemProperty(plantId);
        if (props.rarity === "common") {
          // common → food (+1, repeatable)
          newFoodInv[plantId] = (newFoodInv[plantId] ?? 0) + 1;
        }
        // rare/epic → clothing/decoration, permanently owned once unlocked, no inventory needed
      }

      // Check buddy unlock
      if (park) {
        const discoverCount = newDiscoveries.filter(
          (d) => d.parkId === parkId
        ).length;
        const buddyAlreadyUnlocked = state.gardenItems.some(
          (g) => g.sourceType === "buddy" && g.sourceId === parkId
        );
        if (
          discoverCount >= park.buddy.unlockCondition.discoverCount &&
          !buddyAlreadyUnlocked
        ) {
          const buddyItem: GardenItem = {
            id: `garden-buddy-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            userId: state.user.id,
            sourceType: "buddy",
            sourceId: parkId,
            parkId,
            unlockedAt: Date.now(),
            isDemo,
          };
          newGardenItems = [...newGardenItems, buddyItem];
          const newCharacter = createNewCharacter(parkId);
          newCharacters = [...newCharacters, newCharacter];
          buddyJustUnlocked = true;
        }
      }
    }

    set({
      discoveries: newDiscoveries,
      gardenItems: newGardenItems,
      characters: newCharacters,
      foodInventory: newFoodInv,
    });
    saveState({
      user: state.user,
      discoveries: newDiscoveries,
      gardenItems: newGardenItems,
      characters: newCharacters,
      foodInventory: newFoodInv,
    });

    return { isFirstDiscovery, buddyJustUnlocked };
  },

  unlockAllContent: () => {
    const state = get();
    const now = Date.now();
    const newGardenItems = [...state.gardenItems];
    const newCharacters = [...state.characters];
    const newFoodInv = { ...state.foodInventory };
    const newDiscoveries = [...state.discoveries];
    let added = 0;

    for (const park of state.parks) {
      // Unlock every plant: discovery entry (collection) + garden item (food/clothing/decoration source)
      for (const plant of park.plants) {
        const hasDiscovery = newDiscoveries.some(
          (d) => d.parkId === park.id && d.plantId === plant.id
        );
        if (!hasDiscovery) {
          newDiscoveries.push({
            id: `disc-all-${now}-${Math.random().toString(36).slice(2, 8)}`,
            userId: state.user.id,
            parkId: park.id,
            plantId: plant.id,
            verificationResult: {
              status: "success",
              candidates: [],
              confidence: 1,
              isDemo: true,
              inParkRange: true,
            },
            photoBlobId: undefined,
            discoveredAt: now,
            isDemo: true,
          });
          added += 1;
        }
        const exists = newGardenItems.some(
          (g) => g.sourceType === "plant" && g.sourceId === plant.id
        );
        if (!exists) {
          newGardenItems.push({
            id: `garden-all-${now}-${Math.random().toString(36).slice(2, 8)}`,
            userId: state.user.id,
            sourceType: "plant",
            sourceId: plant.id,
            parkId: park.id,
            unlockedAt: now,
            isDemo: true,
          });
          added += 1;
          const props = getItemProperty(plant.id);
          if (props.rarity === "common") {
            // Stock some food so feeding is instantly playable
            newFoodInv[plant.id] = (newFoodInv[plant.id] ?? 0) + 5;
          }
        }
      }

      // Unlock every buddy + create its character
      const buddyExists = newGardenItems.some(
        (g) => g.sourceType === "buddy" && g.sourceId === park.id
      );
      if (!buddyExists) {
        newGardenItems.push({
          id: `garden-all-buddy-${now}-${Math.random().toString(36).slice(2, 8)}`,
          userId: state.user.id,
          sourceType: "buddy",
          sourceId: park.id,
          parkId: park.id,
          unlockedAt: now,
          isDemo: true,
        });
        newCharacters.push(createNewCharacter(park.id));
        added += 1;
      }
    }

    set({
      gardenItems: newGardenItems,
      characters: newCharacters,
      foodInventory: newFoodInv,
      discoveries: newDiscoveries,
    });
    saveState({
      user: state.user,
      discoveries: newDiscoveries,
      gardenItems: newGardenItems,
      characters: newCharacters,
      foodInventory: newFoodInv,
    });
    return added;
  },

  isPlantDiscovered: (parkId, plantId) => {
    return get().discoveries.some(
      (d) => d.parkId === parkId && d.plantId === plantId
    );
  },

  getDiscoveredPlantIds: (parkId) => {
    return get()
      .discoveries.filter((d) => d.parkId === parkId)
      .map((d) => d.plantId);
  },

  getDiscoveryCount: (parkId) => {
    return get().discoveries.filter((d) => d.parkId === parkId).length;
  },

  getBuddyState: (parkId) => {
    const state = get();
    const park = state.parks.find((p) => p.id === parkId);
    if (!park) return "unknown";
    const buddyUnlocked = state.gardenItems.some(
      (g) => g.sourceType === "buddy" && g.sourceId === parkId
    );
    if (buddyUnlocked) return "unlocked";
    const count = state.discoveries.filter((d) => d.parkId === parkId).length;
    if (count >= park.buddy.unlockCondition.discoverCount) return "unlocked";
    if (count > 0) return "familiar";
    return "unknown";
  },

  // ===========================================================================
  // ParkBuddy growth
  // ===========================================================================

  addGrowth: (parkId, points) => {
    if (points <= 0) return;
    const state = get();
    const current = state.growthPoints ?? {};
    const next = { ...current, [parkId]: (current[parkId] ?? 0) + points };
    set({ growthPoints: next });
    saveState({
      user: state.user,
      discoveries: state.discoveries,
      gardenItems: state.gardenItems,
      characters: state.characters,
      foodInventory: state.foodInventory,
    });
  },

  getGrowthPoints: (parkId) => {
    return get().growthPoints?.[parkId] ?? 0;
  },

  getGardenItemsForPark: (parkId) => {
    return get().gardenItems.filter((g) => g.parkId === parkId);
  },

  getUnlockedBuddyParks: () => {
    return get()
      .gardenItems.filter((g) => g.sourceType === "buddy")
      .map((g) => g.parkId);
  },

  getRecentGardenChange: () => {
    const items = get().gardenItems;
    if (items.length === 0) return null;
    return items.reduce((latest, item) =>
      item.unlockedAt > latest.unlockedAt ? item : latest
    );
  },

  // ===========================================================================
  // Decoration buddy game methods
  // ===========================================================================

  getCharacter: (parkId) => {
    const char = get().characters.find((c) => c.parkId === parkId);
    if (!char) return null;
    return decayHunger(char);
  },

  feedBuddy: (parkId, foodItemId) => {
    const en = currentLang() === "en";
    const state = get();
    const char = state.characters.find((c) => c.parkId === parkId);
    if (!char) {
      return {
        success: false,
        hungerDelta: 0,
        message: en ? "Your buddy hasn't been unlocked yet" : "伙伴还没解锁",
        remainingFood: 0,
      };
    }

    // Check food inventory
    const stock = state.foodInventory[foodItemId] ?? 0;
    if (stock <= 0) {
      return {
        success: false,
        hungerDelta: 0,
        message: en ? "You've run out of this food" : "这种食物已经没有了",
        remainingFood: 0,
      };
    }

    // Get food properties
    const park = state.parks.find((p) => p.id === parkId);
    const plant = state.parks
      .flatMap((p) => p.plants)
      .find((p) => p.id === foodItemId);
    const props = getItemProperty(foodItemId);
    const satiety = props.satiety ?? 10;

    // Consume food
    const newFoodInv = { ...state.foodInventory };
    newFoodInv[foodItemId] = stock - 1;

    // Increase fullness
    const decayed = decayHunger(char);
    const newHunger = Math.min(100, decayed.hunger + satiety);
    const hungerDelta = newHunger - decayed.hunger;

    const updatedChar: BuddyCharacter = {
      ...decayed,
      hunger: newHunger,
      lastFedAt: Date.now(),
    };

    const newCharacters = state.characters.map((c) =>
      c.parkId === parkId ? updatedChar : c
    );

    set({ characters: newCharacters, foodInventory: newFoodInv });
    saveState({
      user: state.user,
      discoveries: state.discoveries,
      gardenItems: state.gardenItems,
      characters: newCharacters,
      foodInventory: newFoodInv,
    });

    const foodName = plant?.name ?? (en ? "food" : "食物");
    const msg = newHunger >= 100
      ? en
        ? `${foodName} was delicious — fullness is all topped up!`
        : `${foodName}吃饱啦！饱食度已经满啦！`
      : en
        ? `${foodName} was so tasty! Fullness +${satiety}`
        : `${foodName}真好吃！饱食度 +${satiety}`;

    return {
      success: true,
      hungerDelta,
      message: msg,
      remainingFood: newFoodInv[foodItemId],
    };
  },

  toggleEquipClothing: (parkId, itemId) => {
    const state = get();
    const char = state.characters.find((c) => c.parkId === parkId);
    if (!char) return { equipped: false };

    const equippedClothing = char.equippedClothingIds ?? [];
    const isEquipped = equippedClothing.includes(itemId);

    // Per-slot equip limits (user feedback: limits should be per category,
    // not a global cap — e.g. hat + outfit + pants + shoes + 2 accessories)
    const SLOT_LIMITS: Record<string, number> = {
      headwear: 1,
      outfit: 1,
      pants: 1,
      footwear: 1,
      accessory: 2,
    };
    const props = getItemProperty(itemId);
    const slot = props.clothingSlot;
    const limit = slot ? (SLOT_LIMITS[slot] ?? 1) : 1;

    let newClothingIds: string[];
    if (isEquipped) {
      // Unequip
      newClothingIds = equippedClothing.filter((id) => id !== itemId);
    } else {
      // All rare plants with the same slot (any park)
      const sameSlotItems = state.parks
        .flatMap((p) => p.plants)
        .filter((p) => {
          const pr = getItemProperty(p.id);
          return pr.rarity === "rare" && pr.clothingSlot === slot;
        })
        .map((p) => p.id);
      const others = equippedClothing.filter(
        (id) => !sameSlotItems.includes(id)
      );
      // Keep only the most recent (limit - 1) same-slot items, then add the new one
      const existingInSlot = equippedClothing.filter((id) =>
        sameSlotItems.includes(id)
      );
      const keptInSlot = existingInSlot.slice(
        Math.max(0, existingInSlot.length - (limit - 1))
      );
      newClothingIds = [...others, ...keptInSlot, itemId];
    }

    const newCharacters = state.characters.map((c) =>
      c.parkId === parkId ? { ...c, equippedClothingIds: newClothingIds } : c
    );
    set({ characters: newCharacters });
    saveState({
      user: state.user,
      discoveries: state.discoveries,
      gardenItems: state.gardenItems,
      characters: newCharacters,
      foodInventory: state.foodInventory,
    });

    return { equipped: !isEquipped };
  },

  toggleEquipDecoration: (parkId, itemId) => {
    const state = get();
    const char = state.characters.find((c) => c.parkId === parkId);
    if (!char) return { equipped: false };

    const equipped = char.equippedDecorationIds ?? [];
    const isEquipped = equipped.includes(itemId);

    let newDecorationIds: string[];
    if (isEquipped) {
      newDecorationIds = equipped.filter((id) => id !== itemId);
    } else {
      newDecorationIds = [...equipped, itemId];
    }

    const newCharacters = state.characters.map((c) =>
      c.parkId === parkId ? { ...c, equippedDecorationIds: newDecorationIds } : c
    );
    set({ characters: newCharacters });
    saveState({
      user: state.user,
      discoveries: state.discoveries,
      gardenItems: state.gardenItems,
      characters: newCharacters,
      foodInventory: state.foodInventory,
    });

    return { equipped: !isEquipped };
  },

  getUnlockedItems: () => {
    const state = get();
    const plantGardenItems = state.gardenItems.filter(
      (g) => g.sourceType === "plant"
    );
    // Dedupe by plant NAME: the same species exists in several parks with
    // different plant ids (e.g. 紫藤 in 黄兴 & 江浦) — keep one item per species
    const seen = new Set<string>();
    const items: GameItem[] = [];
    for (const gardenItem of plantGardenItems) {
      const park = state.parks.find((p) => p.id === gardenItem.parkId);
      if (!park) continue;
      const plant = park.plants.find((p) => p.id === gardenItem.sourceId);
      if (!plant) continue;
      if (seen.has(plant.name)) continue;
      seen.add(plant.name);
      items.push(deriveGameItem(plant, park.themeColor));
    }
    return items;
  },

  getUnlockedItemsForPark: (parkId) => {
    const state = get();
    const park = state.parks.find((p) => p.id === parkId);
    if (!park) return [];
    const plantGardenItems = state.gardenItems.filter(
      (g) => g.sourceType === "plant" && g.parkId === parkId
    );
    const seen = new Set<string>();
    return plantGardenItems
      .map((g) => {
        if (seen.has(g.sourceId)) return null;
        seen.add(g.sourceId);
        const plant = park.plants.find((p) => p.id === g.sourceId);
        if (!plant) return null;
        return deriveGameItem(plant, park.themeColor);
      })
      .filter((i): i is GameItem => i !== null);
  },

  getFoodStock: () => {
    const state = get();
    const result: { item: GameItem; count: number }[] = [];
    for (const [plantId, count] of Object.entries(state.foodInventory)) {
      if (count <= 0) continue;
      const plant = state.parks
        .flatMap((p) => p.plants)
        .find((p) => p.id === plantId);
      if (!plant) continue;
      const park = state.parks.find((p) => p.id === plant.parkId);
      const item = deriveGameItem(plant, park?.themeColor || "#7C9885");
      result.push({ item, count });
    }
    return result;
  },

  getUnlockedClothing: () => {
    return get().getUnlockedItems().filter((i) => i.type === "clothing");
  },

  getUnlockedDecorations: () => {
    return get().getUnlockedItems().filter((i) => i.type === "decoration");
  },

  getStats: () => {
    const state = get();
    const visitedParks = new Set(state.discoveries.map((d) => d.parkId)).size;
    const discoveredPlants = new Set(state.discoveries.map((d) => d.plantId)).size;
    const unlockedBuddies = state.gardenItems.filter(
      (g) => g.sourceType === "buddy"
    ).length;
    const totalItems = new Set(
      state.gardenItems
        .filter((g) => g.sourceType === "plant")
        .map((g) => g.sourceId)
    ).size;
    return { visitedParks, discoveredPlants, unlockedBuddies, totalItems };
  },

  deleteAllData: async () => {
    await clearAllPhotos();
    useVisitStore.getState().clearVisits();
    useResearchStore.getState().clearResearch();
    useTipStore.getState().clearRecords();
    const newUser: UserProfile = {
      id: generateUserId(),
      nickname: pickNickname(),
      createdAt: Date.now(),
    };
    set({
      user: newUser,
      discoveries: [],
      gardenItems: [],
      characters: [],
      foodInventory: {},
      growthPoints: {},
      userLocation: null,
      locationRequested: false,
    });
    saveState({
      user: newUser,
      discoveries: [],
      gardenItems: [],
      characters: [],
      foodInventory: {},
    });
  },
}));
