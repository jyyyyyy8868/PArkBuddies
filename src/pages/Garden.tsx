// My Buddies — Decoration & Nurture game interface
// Route: /garden
// Buddies live in their homes, get hungry and need feeding
// Plants are graded by rarity: Common → Food, Rare → Clothing, Epic → Home Decor
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sprout,
  MapPin,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Leaf,
  Utensils,
  Shirt,
  Home,
  Lock,
  Check,
  Soup,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import BuddyIllustration from "@/components/BuddyIllustration";
import SvgDisplay from "@/components/SvgDisplay";
import type { GameItem } from "@/models/types";
import { rarityLabel, rarityColor } from "@/data/itemProperties";
import { getBuddyFit, SLOT_ANCHOR_Y } from "@/data/buddyFit";
import { cn } from "@/lib/utils";
import { useTr, useLang, useParks, trGameItem } from "@/i18n";

function getHungerEmoji(hunger: number): string {
  if (hunger >= 80) return "😋";
  if (hunger >= 50) return "🙂";
  if (hunger >= 30) return "😐";
  if (hunger >= 10) return "😟";
  return "😩";
}

// Display order and per-slot equip limits (shown as hints in the clothing tab)
const CLOTHING_SLOT_ORDER = ["headwear", "outfit", "pants", "footwear", "accessory"];

/** Character home scene: layered overlay (background + decor + character + clothing).
 *  Clothing items are fitted to THIS buddy's body via buddyFit transforms,
 *  so hats sit on the head, pants on the legs, shoes on the feet — every IP. */
function CharacterScene({
  parkId,
  buddySvg,
  clothingSvgs,
  decorationSvgs,
  themeColor,
}: {
  parkId: string;
  buddySvg: string;
  clothingSvgs: { svg: string; slot: string }[];
  decorationSvgs: string[];
  themeColor: string;
}) {
  // Remove opaque background rect from character SVG (otherwise it would cover the decor layer)
  const cleanBuddySvg = buddySvg.replace(
    /<rect\s+width="100"\s+height="100"\s+fill="[^"]*"\s*\/?>/g,
    ""
  );

  // Background room SVG
  const roomBgSvg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block;position:absolute;top:0;left:0"><rect width="100" height="100" rx="8" fill="${themeColor}08"/><rect y="75" width="100" height="25" rx="8" fill="${themeColor}12"/><rect x="0" y="0" width="100" height="8" rx="8" fill="${themeColor}15"/></svg>`;

  // Decoration SVG (below character, above background)
  const decorationLayer = decorationSvgs.length > 0
    ? `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block;position:absolute;top:0;left:0">${decorationSvgs.join("\n")}</svg>`
    : "";

  // Fit each equipped clothing item to this buddy's body shape:
  // wrap the item group so the canonical slot anchor lands on the buddy's anchor
  const fit = getBuddyFit(parkId);
  const fittedClothing = clothingSvgs.map(({ svg, slot }) => {
    const anchor = SLOT_ANCHOR_Y[slot] ?? 52;
    const slotFit = (fit as unknown as Record<string, { y: number; s: number }>)[slot];
    const { y, s } = slotFit ?? { y: anchor, s: 1 };
    return `<g transform="translate(50 ${y}) scale(${s}) translate(-50 ${-anchor})">${svg}</g>`;
  });

  // Clothing SVG (above character)
  const clothingLayer = fittedClothing.length > 0
    ? `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block;position:absolute;top:0;left:0">${fittedClothing.join("\n")}</svg>`
    : "";

  return (
    <div
      id="buddy-scene"
      className="relative w-full aspect-square max-w-[280px] mx-auto animate-breathe rounded-2xl overflow-hidden"
      style={{ backgroundColor: `${themeColor}05`, position: "relative" }}
    >
      <div
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }}
        dangerouslySetInnerHTML={{ __html: roomBgSvg }}
      />
      {decorationLayer && (
        <div
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 2 }}
          dangerouslySetInnerHTML={{ __html: decorationLayer }}
        />
      )}
      <div
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 3 }}
        dangerouslySetInnerHTML={{ __html: cleanBuddySvg }}
      />
      {clothingLayer && (
        <div
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 4 }}
          dangerouslySetInnerHTML={{ __html: clothingLayer }}
        />
      )}
    </div>
  );
}

export default function Garden() {
  const navigate = useNavigate();
  const tr = useTr();
  const lang = useLang();
  const parks = useParks();
  const gardenItems = useAppStore((s) => s.gardenItems);
  const characters = useAppStore((s) => s.characters);
  const foodInventory = useAppStore((s) => s.foodInventory);
  const getCharacter = useAppStore((s) => s.getCharacter);
  const feedBuddy = useAppStore((s) => s.feedBuddy);
  const toggleEquipClothing = useAppStore((s) => s.toggleEquipClothing);
  const toggleEquipDecoration = useAppStore((s) => s.toggleEquipDecoration);
  const getUnlockedItems = useAppStore((s) => s.getUnlockedItems);
  const unlockAllContent = useAppStore((s) => s.unlockAllContent);

  const [selectedParkId, setSelectedParkId] = useState<string | null>(null);
  const [feedMsg, setFeedMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"food" | "clothing" | "decoration">("food");
  // Hidden admin panel: open by tapping the page title 5 times quickly
  const [secretPanel, setSecretPanel] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const titleTapRef = useRef({ count: 0, ts: 0 });

  const deleteAllData = useAppStore((s) => s.deleteAllData);

  // Lang-aware labels (rebuilt every render, so they follow language switches)
  const hungerLabelFor = (hunger: number): string => {
    if (hunger >= 80) return tr("吃得很饱", "Nicely full");
    if (hunger >= 50) return tr("状态不错", "Feeling good");
    if (hunger >= 30) return tr("有点饿了", "A little hungry");
    if (hunger >= 10) return tr("很饿了", "Very hungry");
    return tr("饿扁了！", "Starving!");
  };
  const clothingSlotLabel: Record<string, string> = {
    headwear: tr("头饰", "Headwear"),
    outfit: tr("服装", "Outfit"),
    pants: tr("下装", "Bottoms"),
    footwear: tr("鞋子", "Shoes"),
    accessory: tr("配饰", "Accessory"),
  };
  const SLOT_LIMIT_HINT: Record<string, string> = {
    headwear: tr("头饰 · 最多 1 件", "Headwear · max 1"),
    outfit: tr("服装 · 最多 1 件", "Outfit · max 1"),
    pants: tr("下装 · 最多 1 件", "Bottoms · max 1"),
    footwear: tr("鞋子 · 最多 1 件", "Shoes · max 1"),
    accessory: tr("配饰 · 最多 2 件", "Accessory · max 2"),
  };
  const decorationSlotLabel: Record<string, string> = {
    furniture: tr("家具", "Furniture"),
    plant: tr("绿植", "Plant"),
    scenery: tr("布景", "Scenery"),
  };

  const handleTitleTap = () => {
    const now = Date.now();
    const t = titleTapRef.current;
    t.count = now - t.ts < 2500 ? t.count + 1 : 1;
    t.ts = now;
    if (t.count >= 5) {
      t.count = 0;
      setSecretPanel(true);
      setResetArmed(false);
      setFeedMsg(tr("🤫 管理面板已开启", "🤫 Admin panel opened"));
    }
  };

  const handleUnlockAll = () => {
    const added = unlockAllContent();
    setSecretPanel(false);
    setFeedMsg(
      added > 0
        ? tr(`🎉 一键解锁完成！新增 ${added} 项内容`, `🎉 Unlocked everything! ${added} new items`)
        : tr("已经全部解锁啦～", "Already all unlocked~")
    );
  };

  const handleResetAll = async () => {
    if (!resetArmed) {
      setResetArmed(true);
      return;
    }
    await deleteAllData();
    setSecretPanel(false);
    setResetArmed(false);
    setSelectedParkId(null);
    setFeedMsg(tr("🌱 已重置全部数据，从零开始", "🌱 All data reset, starting fresh"));
  };

  // Keyboard shortcuts (user's hidden keys): U = unlock all, R = reset all
  // (press twice to confirm). Guarded against typing in inputs.
  const resetArmedRef = useRef(false);
  useEffect(() => {
    resetArmedRef.current = resetArmed;
  }, [resetArmed]);
  // Auto-disarm the reset confirm after 6s
  useEffect(() => {
    if (!resetArmed) return;
    const t = setTimeout(() => setResetArmed(false), 6000);
    return () => clearTimeout(t);
  }, [resetArmed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "u") {
        e.preventDefault();
        const added = unlockAllContent();
        setSecretPanel(false);
        setFeedMsg(
          added > 0
            ? tr(`🎉 一键解锁完成！新增 ${added} 项内容`, `🎉 Unlocked everything! ${added} new items`)
            : tr("已经全部解锁啦～", "Already all unlocked~")
        );
      } else if (key === "r") {
        e.preventDefault();
        if (!resetArmedRef.current) {
          setResetArmed(true);
          setFeedMsg(tr("⚠️ 再按一次 R 确认重置全部数据", "⚠️ Press R again to confirm full reset"));
        } else {
          deleteAllData();
          setSecretPanel(false);
          setResetArmed(false);
          setSelectedParkId(null);
          setFeedMsg(tr("🌱 已重置全部数据，从零开始", "🌱 All data reset, starting fresh"));
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tr]);

  // Calculate unlocked buddy parks from raw state (avoid selector returning a new array)
  const unlockedBuddyParks = useMemo(
    () => gardenItems.filter((g) => g.sourceType === "buddy").map((g) => g.parkId),
    [gardenItems]
  );

  const selectedPark = selectedParkId
    ? parks.find((p) => p.id === selectedParkId)
    : null;

  // Get character from raw characters array (avoid getCharacter returning a new object each time)
  const selectedCharacter = selectedParkId
    ? characters.find((c) => c.parkId === selectedParkId) ?? null
    : null;
  // Decayed character state for display (only use hunger for display)
  const displayHunger = selectedParkId ? getCharacter(selectedParkId)?.hunger ?? 0 : 0;

  // All unlocked items - stabilize reference with useMemo
  const allItems = useMemo(() => getUnlockedItems(), [gardenItems, parks]);
  // Display-ready (translated) items: wrap with trGameItem for lang-aware names
  const allItemsT = useMemo(() => allItems.map((i) => trGameItem(i, lang)), [allItems, lang]);
  const foodItems = useMemo(() => allItemsT.filter((i) => i.type === "food"), [allItemsT]);
  const clothingItems = useMemo(() => allItemsT.filter((i) => i.type === "clothing"), [allItemsT]);
  const decorationItems = useMemo(() => allItemsT.filter((i) => i.type === "decoration"), [allItemsT]);

  // Same species exists in multiple parks (different plant ids). Merge food
  // stock across same-name plants: display the summed count and feed from the
  // first id that actually has stock.
  const foodStockInfo = useMemo(() => {
    const info = new Map<string, { count: number; feedId: string }>();
    const allPlantIdsByName = new Map<string, string[]>();
    for (const park of parks) {
      for (const plant of park.plants) {
        const ids = allPlantIdsByName.get(plant.name) ?? [];
        ids.push(plant.id);
        allPlantIdsByName.set(plant.name, ids);
      }
    }
    for (const item of foodItems) {
      const ids = allPlantIdsByName.get(item.name) ?? [item.id];
      const count = ids.reduce((sum, id) => sum + (foodInventory[id] ?? 0), 0);
      const feedId = ids.find((id) => (foodInventory[id] ?? 0) > 0) ?? item.id;
      info.set(item.id, { count, feedId });
    }
    return info;
  }, [foodItems, foodInventory, parks]);

  // Resolve an equipped item id to a surviving (deduped) item. The equipped id
  // may belong to a duplicate species that got merged — fall back by name.
  const resolveItem = useCallback(
    (id: string): GameItem | null => {
      const direct = allItemsT.find((i) => i.id === id);
      if (direct) return direct;
      for (const park of parks) {
        const plant = park.plants.find((p) => p.id === id);
        if (plant) return allItemsT.find((i) => i.name === plant.name) ?? null;
      }
      return null;
    },
    [allItemsT, parks]
  );

  // Equipped clothing SVGs for the current character
  const equippedClothingSvgs = useMemo(() => {
    if (!selectedCharacter) return [];
    return selectedCharacter.equippedClothingIds
      .map(resolveItem)
      .filter((i): i is GameItem => i !== null && !!i.decorationSvg)
      .map((i) => ({ svg: i.decorationSvg, slot: i.clothingSlot || "accessory" }));
  }, [selectedCharacter, resolveItem]);

  // Equipped decoration SVGs for the current character
  const equippedDecorationSvgs = useMemo(() => {
    if (!selectedCharacter) return [];
    return selectedCharacter.equippedDecorationIds
      .map(resolveItem)
      .filter((i): i is GameItem => i !== null && !!i.decorationSvg)
      .map((i) => i.decorationSvg);
  }, [selectedCharacter, resolveItem]);

  // Feed message auto-dismiss
  useEffect(() => {
    if (feedMsg) {
      const timer = setTimeout(() => setFeedMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [feedMsg]);

  const handleFeed = (foodItemId: string) => {
    if (!selectedParkId) return;
    const result = feedBuddy(selectedParkId, foodItemId);
    setFeedMsg(result.message);
  };

  const handleToggleClothing = (itemId: string) => {
    if (!selectedParkId) return;
    toggleEquipClothing(selectedParkId, itemId);
  };

  const handleToggleDecoration = (itemId: string) => {
    if (!selectedParkId) return;
    const result = toggleEquipDecoration(selectedParkId, itemId);
    const item = allItemsT.find((i) => i.id === itemId);
    const itemName = item?.name ?? tr("装饰", "a decoration");
    if (result.equipped) {
      setFeedMsg(tr(`🪴 已把「${itemName}」搬进小屋`, `🪴 Moved “${itemName}” into the little home`));
    } else {
      setFeedMsg(tr(`已收起「${itemName}」`, `Put away “${itemName}”`));
    }
    // Scroll the scene into view so the placement change is visible
    requestAnimationFrame(() => {
      document
        .getElementById("buddy-scene")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  // Empty state
  if (gardenItems.length === 0) {
    return (
      <div className="animate-fade-in px-4 pt-4">
        <header className="mb-6">
          <h1
            onClick={handleTitleTap}
            className="font-display text-3xl text-sage-800 select-none"
          >
            {tr("伙伴小屋", "Buddy Home")}
          </h1>
          <p className="text-sm text-sage-500 mt-1">
            {tr(
              "装扮你的 ParkBuddy，喂喂它、给它穿衣服、布置小家",
              "Dress up your ParkBuddy — feed it, dress it up, and decorate its little home"
            )}
          </p>
          {secretPanel && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-sage-400">{tr("🤫 管理面板", "🤫 Admin panel")}</span>
              <button onClick={handleUnlockAll} className="btn-secondary !py-1.5 !px-3 text-xs">
                {tr("🔓 解锁全部", "🔓 Unlock all")}
              </button>
              <button
                onClick={handleResetAll}
                className={
                  resetArmed
                    ? "btn-primary !py-1.5 !px-3 text-xs bg-red-500 border-red-500"
                    : "btn-secondary !py-1.5 !px-3 text-xs"
                }
              >
                {resetArmed ? tr("⚠️ 再点一次确认重置", "⚠️ Tap again to confirm reset") : tr("🔄 重置全部数据", "🔄 Reset all data")}
              </button>
              <button
                onClick={() => {
                  setSecretPanel(false);
                  setResetArmed(false);
                }}
                className="btn-secondary !py-1.5 !px-3 text-xs"
              >
                {tr("收起", "Hide")}
              </button>
            </div>
          )}
        </header>
        <div className="card flex flex-col items-center text-center py-12">
          <div className="w-24 h-24 rounded-full bg-sage-100 flex items-center justify-center mb-4 animate-sway">
            <Sprout className="w-10 h-10 text-sage-400" />
          </div>
          <p className="text-sage-600 mb-1">{tr("还没有伙伴", "No buddies yet")}</p>
          <p className="text-sm text-sage-400 mb-6">
            {tr(
              "去公园探索、发现植物，或者开始一次公园访问，就能解锁你的自然伙伴！",
              "Explore parks, discover plants, or start a park visit to unlock your nature buddies!"
            )}
          </p>
          <button onClick={() => navigate("/explore")} className="btn-primary">
            {tr("去探索", "Go Explore")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in px-4 pt-4">
      <header className="mb-4">
        <h1
          onClick={handleTitleTap}
          className="font-display text-3xl text-sage-800 select-none"
        >
          {tr("伙伴小屋", "Buddy Home")}
        </h1>
        <p className="text-sm text-sage-500 mt-1">
          {tr(
            "喂食、换装、布置小家，陪伴你的 ParkBuddy 长大",
            "Feed, dress up and decorate — grow together with your ParkBuddy"
          )}
        </p>
        {secretPanel && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-sage-400">
              {tr(
                "🤫 管理面板（快捷键：U 解锁 · R 连按两次重置）",
                "🤫 Admin panel (shortcuts: U to unlock · press R twice to reset)"
              )}
            </span>
            <button onClick={handleUnlockAll} className="btn-secondary !py-1.5 !px-3 text-xs">
              {tr("🔓 解锁全部", "🔓 Unlock all")}
            </button>
            <button
              onClick={handleResetAll}
              className={
                resetArmed
                  ? "btn-primary !py-1.5 !px-3 text-xs bg-red-500 border-red-500"
                  : "btn-secondary !py-1.5 !px-3 text-xs"
              }
            >
              {resetArmed ? tr("⚠️ 再点一次确认重置", "⚠️ Tap again to confirm reset") : tr("🔄 重置全部数据", "🔄 Reset all data")}
            </button>
            <button
              onClick={() => {
                setSecretPanel(false);
                setResetArmed(false);
              }}
              className="btn-secondary !py-1.5 !px-3 text-xs"
            >
              {tr("收起", "Hide")}
            </button>
          </div>
        )}
      </header>

      {/* Character selection list */}
      {!selectedParkId && (
        <>
          {/* Stats card */}
          <div
            className="card mb-4"
            style={{
              background:
                "linear-gradient(135deg, #f0f5f1 0%, #faf7f0 100%)",
            }}
          >
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-2xl font-display text-sage-700">
                  {unlockedBuddyParks.length}
                </p>
                <p className="text-xs text-sage-400">{tr("伙伴", "Buddies")}</p>
              </div>
              <div>
                <p className="text-2xl font-display text-sage-700">
                  {allItems.length}
                </p>
                <p className="text-xs text-sage-400">{tr("装扮物品", "Items")}</p>
              </div>
              <div>
                <p className="text-2xl font-display text-sage-700">
                  {Object.values(foodInventory).reduce((a, b) => a + b, 0)}
                </p>
                <p className="text-xs text-sage-400">{tr("食物", "Food")}</p>
              </div>
            </div>
          </div>

          {/* Buddy list */}
          <h2 className="font-serif text-lg text-sage-700 mb-3">{tr("选择伙伴", "Choose a Buddy")}</h2>
          <div className="space-y-3">
            {unlockedBuddyParks.map((parkId) => {
              const park = parks.find((p) => p.id === parkId);
              if (!park) return null;
              const char = getCharacter(parkId);
              const hunger = char?.hunger ?? 80;
              const hungerEmoji = getHungerEmoji(hunger);
              const hungerLabel = hungerLabelFor(hunger);
              return (
                <button
                  key={parkId}
                  onClick={() => setSelectedParkId(parkId)}
                  className="card w-full flex items-center gap-4 text-left hover:shadow-float transition-all"
                  style={{ backgroundColor: `${park.themeColor}0D` }}
                >
                  <div className="animate-breathe flex-shrink-0">
                    <BuddyIllustration
                      parkId={parkId}
                      state="unlocked"
                      size="md"
                      animate
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg text-sage-800">
                      {park.buddy.name}
                    </h3>
                    <p className="text-xs text-sage-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {park.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs text-sage-600">
                        {hungerEmoji} {hungerLabel}
                      </span>
                      {char && char.equippedClothingIds.length > 0 && (
                        <span className="text-xs text-sage-500 flex items-center gap-0.5">
                          <Shirt className="w-3 h-3" />
                          {char.equippedClothingIds.length}
                        </span>
                      )}
                      {char && char.equippedDecorationIds.length > 0 && (
                        <span className="text-xs text-sage-500 flex items-center gap-0.5">
                          <Home className="w-3 h-3" />
                          {char.equippedDecorationIds.length}
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-sage-400 flex-shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Locked buddies */}
          {(() => {
            const lockedParks = parks.filter(
              (p) => !unlockedBuddyParks.includes(p.id)
            );
            if (lockedParks.length === 0) return null;
            return (
              <div className="mt-6">
                <h2 className="font-serif text-lg text-sage-700 mb-3">
                  {tr("未解锁的伙伴", "Locked Buddies")}
                </h2>
                <div className="space-y-2">
                  {lockedParks.map((park) => (
                    <div
                      key={park.id}
                      className="card flex items-center gap-3 opacity-60"
                    >
                      <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center flex-shrink-0">
                        <Lock className="w-5 h-5 text-sage-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-sage-600">
                          {park.buddy.name}
                        </p>
                        <p className="text-xs text-sage-400">
                          {park.name} · {tr("去探索公园解锁", "explore the park to unlock")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </>
      )}

      {/* Character detail / nurture interface */}
      {selectedPark && selectedCharacter && (
        <div className="animate-fade-in">
          <button
            onClick={() => setSelectedParkId(null)}
            className="btn-ghost text-sm text-sage-500 mb-3"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            {tr("返回伙伴列表", "Back to buddy list")}
          </button>

          {/* Character home scene */}
          <div
            className="card mb-4 overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${selectedPark.themeColor}22 0%, ${selectedPark.themeColor}08 100%)`,
            }}
          >
            <div className="flex flex-col items-center pt-4 pb-2">
              <p className="text-xs text-sage-400 mb-2 flex items-center gap-1">
                <Home className="w-3 h-3" />
                {selectedPark.buddy.name}
                {tr("的小屋", "'s Home")}
              </p>
              <CharacterScene
                parkId={selectedPark.id}
                buddySvg={selectedPark.buddy.fullSvg}
                clothingSvgs={equippedClothingSvgs}
                decorationSvgs={equippedDecorationSvgs}
                themeColor={selectedPark.themeColor}
              />
              <h2 className="font-display text-xl text-sage-800 mt-2">
                {selectedPark.buddy.name}
              </h2>
              <p className="text-xs text-sage-400 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {selectedPark.name}
              </p>
            </div>

            {/* Hunger value */}
            <div className="px-4 pb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-sage-600 flex items-center gap-1">
                  <Soup className="w-3.5 h-3.5" style={{ color: selectedPark.themeColor }} />
                  {tr("饱腹感", "Fullness")}
                </span>
                <span className="text-xs text-sage-500">
                  {getHungerEmoji(displayHunger)}{" "}
                  {displayHunger}/100 · {hungerLabelFor(displayHunger)}
                </span>
              </div>
              <div className="h-2.5 bg-cream-200 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    displayHunger < 20 && "animate-pulse"
                  )}
                  style={{
                    width: `${displayHunger}%`,
                    background:
                      displayHunger < 30
                        ? "linear-gradient(90deg, #E5546B, #C04560)"
                        : `linear-gradient(90deg, ${selectedPark.themeColor}, ${selectedPark.themeColor}CC)`,
                  }}
                />
              </div>
              {displayHunger < 20 && (
                <p className="text-xs text-red-400 mt-1 text-center animate-pulse">
                  {tr(
                    `${selectedPark.buddy.name}饿扁了！快喂点吃的吧！`,
                    `${selectedPark.buddy.name} is starving! Time for a snack!`
                  )}
                </p>
              )}
            </div>

            {/* Feed message */}
            {feedMsg && (
              <div className="mx-4 mb-3 p-3 rounded-2xl bg-sage-50 animate-pop-in">
                <p className="text-sm text-sage-700 text-center">
                  <Sparkles className="w-4 h-4 inline mr-1" />
                  {feedMsg}
                </p>
              </div>
            )}
          </div>

          {/* Item panel tabs */}
          <div className="card mb-4">
            <div className="flex gap-1 p-1 bg-sage-50 rounded-2xl mb-3">
              <button
                onClick={() => setActiveTab("food")}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-sm transition-all",
                  activeTab === "food"
                    ? "bg-white shadow-card text-sage-700"
                    : "text-sage-400"
                )}
              >
                <Utensils className="w-4 h-4" />
                {tr("食物", "Food")} ({Object.values(foodInventory).reduce((a, b) => a + b, 0)})
              </button>
              <button
                onClick={() => setActiveTab("clothing")}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-sm transition-all",
                  activeTab === "clothing"
                    ? "bg-white shadow-card text-sage-700"
                    : "text-sage-400"
                )}
              >
                <Shirt className="w-4 h-4" />
                {tr("服饰", "Clothing")} ({clothingItems.length})
              </button>
              <button
                onClick={() => setActiveTab("decoration")}
                className={cn(
                  "flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-sm transition-all",
                  activeTab === "decoration"
                    ? "bg-white shadow-card text-sage-700"
                    : "text-sage-400"
                )}
              >
                <Home className="w-4 h-4" />
                {tr("装饰", "Decor")} ({decorationItems.length})
              </button>
            </div>

            {/* Food panel */}
            {activeTab === "food" && (
              <div>
                {foodItems.length === 0 ? (
                  <p className="text-xs text-sage-400 text-center py-6">
                    {tr(
                      "还没有食物！去公园发现常见植物就能获得食物",
                      "No food yet! Discover common plants in the parks to gather food"
                    )}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {foodItems.map((item) => {
                      const stock = foodStockInfo.get(item.id);
                      const count = stock?.count ?? foodInventory[item.id] ?? 0;
                      const disabled = count <= 0;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleFeed(stock?.feedId ?? item.id)}
                          disabled={disabled}
                          className={cn(
                            "flex flex-col gap-1.5 p-2.5 rounded-2xl transition-all text-left",
                            disabled
                              ? "bg-sage-50 opacity-50"
                              : "bg-white hover:bg-sage-50 shadow-card hover:shadow-float"
                          )}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
                              style={{ backgroundColor: `${rarityColor(item.rarity)}1a` }}
                            >
                              <SvgDisplay
                                svg={item.iconSvg}
                                className="w-full h-full p-1"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-sage-800 truncate">
                                {tr(`${item.name}（食物）`, `${item.name} Food`)}
                              </p>
                              <p className="text-xs" style={{ color: rarityColor(item.rarity) }}>
                                {tr("食物", "Food item")}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-sage-400">
                              {tr("饱腹感", "Fullness")} +{item.satiety}
                            </span>
                            <span className={cn("font-medium", count > 0 ? "text-sage-700" : "text-sage-300")}>
                              x{count}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
                <p className="text-xs text-sage-300 mt-2 text-center">
                  {tr(
                    "发现常见植物可获得食物，伙伴饿了就喂它",
                    "Discover common plants for food — feed your buddy whenever it's hungry"
                  )}
                </p>
              </div>
            )}

            {/* Clothing panel — grouped by slot (hat / outfit / pants / shoes / accessory) */}
            {activeTab === "clothing" && (
              <div>
                {clothingItems.length === 0 ? (
                  <p className="text-xs text-sage-400 text-center py-6">
                    {tr(
                      "还没有服饰！去公园发现稀有植物就能获得服饰装扮",
                      "No outfits yet! Discover rare plants in the parks to unlock clothing"
                    )}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {CLOTHING_SLOT_ORDER.map((slot) => {
                      const slotItems = clothingItems.filter(
                        (i) => (i.clothingSlot || "accessory") === slot
                      );
                      if (slotItems.length === 0) return null;
                      return (
                        <div key={slot}>
                          <p className="text-xs text-sage-500 font-medium mb-1.5">
                            {SLOT_LIMIT_HINT[slot]}
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            {slotItems.map((item) => {
                              const isEquipped =
                                selectedCharacter.equippedClothingIds.includes(item.id);
                              return (
                                <button
                                  key={item.id}
                                  onClick={() => handleToggleClothing(item.id)}
                                  className={cn(
                                    "flex flex-col gap-1.5 p-2.5 rounded-2xl transition-all text-left",
                                    isEquipped
                                      ? "ring-2"
                                      : "bg-white hover:bg-sage-50 shadow-card hover:shadow-float"
                                  )}
                                  style={
                                    isEquipped
                                      ? {
                                          backgroundColor: `${item.themeColor}0D`,
                                          borderColor: item.themeColor,
                                        }
                                      : undefined
                                  }
                                >
                                  <div className="flex items-center gap-2">
                                    <div
                                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
                                      style={{ backgroundColor: `${rarityColor(item.rarity)}1a` }}
                                    >
                                      <SvgDisplay
                                        svg={item.iconSvg}
                                        className="w-full h-full p-1"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-medium text-sage-800 truncate">
                                        {item.name}
                                      </p>
                                      <p className="text-xs" style={{ color: rarityColor(item.rarity) }}>
                                        {clothingSlotLabel[item.clothingSlot || ""]} · {tr("服饰道具", "Clothing")}
                                      </p>
                                    </div>
                                  </div>
                                  {isEquipped && (
                                    <span
                                      className="text-xs px-2 py-0.5 rounded-full text-white text-center"
                                      style={{ backgroundColor: item.themeColor }}
                                    >
                                      {tr("穿着中", "Wearing")}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                <p className="text-xs text-sage-300 mt-2 text-center">
                  {tr(
                    "点击穿上/脱下 · 头饰服装下装鞋子各 1 件，配饰可 2 件",
                    "Tap to wear or remove · 1 each for headwear, outfit, bottoms and shoes · up to 2 accessories"
                  )}
                </p>
              </div>
            )}

            {/* Decoration panel */}
            {activeTab === "decoration" && (
              <div>
                {decorationItems.length === 0 ? (
                  <p className="text-xs text-sage-400 text-center py-6">
                    {tr(
                      "还没有装饰！去公园发现史诗植物就能获得小屋装饰",
                      "No decorations yet! Discover epic plants in the parks to unlock home decor"
                    )}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {decorationItems.map((item) => {
                      const isEquipped =
                        selectedCharacter.equippedDecorationIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleToggleDecoration(item.id)}
                          className={cn(
                            "flex flex-col gap-1.5 p-2.5 rounded-2xl transition-all text-left",
                            isEquipped
                              ? "ring-2"
                              : "bg-white hover:bg-sage-50 shadow-card hover:shadow-float"
                          )}
                          style={
                            isEquipped
                              ? {
                                  backgroundColor: `${item.themeColor}0D`,
                                  borderColor: item.themeColor,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
                              style={{ backgroundColor: `${rarityColor(item.rarity)}1a` }}
                            >
                              <SvgDisplay
                                svg={item.iconSvg}
                                className="w-full h-full p-1"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-sage-800 truncate">
                                {tr(
                                  `${item.name}（${decorationSlotLabel[item.decorationSlot || ""]}）`,
                                  `${item.name} ${decorationSlotLabel[item.decorationSlot || ""]}`
                                )}
                              </p>
                              <p className="text-xs" style={{ color: rarityColor(item.rarity) }}>
                                {tr("家居装饰", "Home decor")}
                              </p>
                            </div>
                          </div>
                          {isEquipped && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full text-white text-center"
                              style={{ backgroundColor: item.themeColor }}
                            >
                              {tr("已摆放", "Placed")}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
                <p className="text-xs text-sage-300 mt-2 text-center">
                  {tr(
                    "点击装饰放进/移出伙伴的小家",
                    "Tap to place or remove decor from your buddy's home"
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Item collection progress */}
          <div className="card mb-4">
            <h3 className="font-serif text-base text-sage-700 mb-2">
              {tr("收集进度", "Item Collection Progress")}
            </h3>
            <p className="text-xs text-sage-400 mb-3">
              {tr(
                "不同公园有不同的植物。常见植物出食物，稀有植物出服饰，史诗植物出装饰",
                "Different parks have different plants. Common plants yield food, rare plants yield clothing, epic plants yield decor"
              )}
            </p>
            <div className="space-y-1.5">
              {parks.map((park) => {
                const items = allItems.filter((i) => i.parkId === park.id);
                const foodCount = items.filter((i) => i.type === "food").length;
                const clothCount = items.filter((i) => i.type === "clothing").length;
                const decoCount = items.filter((i) => i.type === "decoration").length;
                const total = park.plants.length;
                const isUnlocked = unlockedBuddyParks.includes(park.id);
                return (
                  <button
                    key={park.id}
                    onClick={() => navigate(`/park/${park.id}`)}
                    className="w-full flex items-center gap-2 p-2 rounded-xl hover:bg-sage-50 transition-colors text-left"
                  >
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: park.themeColor }}
                    />
                    <span className="text-xs text-sage-700 flex-1 truncate">
                      {park.name}
                    </span>
                    <span className="text-xs flex items-center gap-1.5">
                      {foodCount > 0 && (
                        <span className="text-sage-500 flex items-center gap-0.5">
                          <Utensils className="w-3 h-3" />
                          {foodCount}
                        </span>
                      )}
                      {clothCount > 0 && (
                        <span className="text-blue-500 flex items-center gap-0.5">
                          <Shirt className="w-3 h-3" />
                          {clothCount}
                        </span>
                      )}
                      {decoCount > 0 && (
                        <span className="text-purple-500 flex items-center gap-0.5">
                          <Home className="w-3 h-3" />
                          {decoCount}
                        </span>
                      )}
                      <span className="text-sage-400">/{total}</span>
                    </span>
                    {!isUnlocked && <Lock className="w-3 h-3 text-sage-300" />}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => navigate("/explore")}
            className="btn-secondary w-full"
          >
            {tr("去更多公园解锁伙伴", "Visit more parks to unlock buddies")}
          </button>
        </div>
      )}
    </div>
  );
}
