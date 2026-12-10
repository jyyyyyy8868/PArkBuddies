// Collection — plant encyclopedia (discovered vs undiscovered) + collectibles
// + submitted nature tip tasks ("小收藏").
// Route: /collection
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Leaf, Home, ChevronRight, Footprints } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useTipStore, type TipRecord } from "@/store/useTipStore";
import { getPhotoURL } from "@/services/photoStorage";
import { NATURE_TIPS } from "@/lib/natureTips";
import SvgDisplay from "@/components/SvgDisplay";
import { getItemProperty, rarityColor } from "@/data/itemProperties";
import { cn } from "@/lib/utils";
import { useTr, useParks } from "@/i18n";

type CollectionTab = "plants" | "items" | "tips";

/** Thumbnail for a photo tip record (loads blob from IndexedDB) */
function TipPhotoThumb({ blobId }: { blobId: string }) {
  const tr = useTr();
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    getPhotoURL(blobId).then((u) => {
      if (active && u) setUrl(u);
    });
    return () => {
      active = false;
    };
  }, [blobId]);
  if (!url) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Leaf className="w-6 h-6 text-sage-300" />
      </div>
    );
  }
  return <img src={url} alt={tr("自然发现", "Nature find")} className="w-full h-full object-cover" />;
}

/** One submitted tip task record */
function TipRecordTile({ record }: { record: TipRecord }) {
  const tr = useTr();
  const tip = NATURE_TIPS.find((t) => t.id === record.tipId);
  const d = new Date(record.ts);
  const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
  const kindLabel =
    record.kind === "walk"
      ? tr("散步", "Walk")
      : record.kind === "photo"
        ? tr("拍照", "Photo")
        : tr("观察", "Observe");
  return (
    <div className="card !p-2 flex flex-col items-center">
      <div className="w-full aspect-square rounded-xl overflow-hidden bg-cream-200/60 flex items-center justify-center mb-1">
        {record.photoBlobId ? (
          <TipPhotoThumb blobId={record.photoBlobId} />
        ) : (
          <span className="text-3xl">{record.kind === "walk" ? "🚶" : (tip?.icon ?? "🌿")}</span>
        )}
      </div>
      <p className="text-[11px] text-sage-700 truncate w-full text-center font-medium">
        {record.kind === "walk" && !record.photoBlobId
          ? tr(`${record.steps ?? 0} 步`, `${record.steps ?? 0} steps`)
          : kindLabel}
      </p>
      <p className="text-[10px] text-sage-400 truncate w-full text-center">
        {tip?.icon} {dateStr}
      </p>
      {record.note && (
        <p className="text-[10px] text-sage-500 line-clamp-2 w-full text-center leading-snug mt-0.5">
          “{record.note}”
        </p>
      )}
    </div>
  );
}

export default function Collection() {
  const navigate = useNavigate();
  const tr = useTr();
  const parks = useParks();
  const discoveries = useAppStore((s) => s.discoveries);
  const gardenItems = useAppStore((s) => s.gardenItems);
  const foodInventory = useAppStore((s) => s.foodInventory);
  const tipRecords = useTipStore((s) => s.records);

  const [tab, setTab] = useState<CollectionTab>("plants");
  const [filterParkId, setFilterParkId] = useState<string>("all");

  const TABS: { value: CollectionTab; label: string }[] = [
    { value: "plants", label: tr("植物图鉴", "Plants") },
    { value: "items", label: tr("自然收藏品", "Collectibles") },
    { value: "tips", label: tr("小发现收藏", "Little Finds") },
  ];

  const isDiscovered = (parkId: string, plantId: string) =>
    discoveries.some((d) => d.parkId === parkId && d.plantId === plantId);

  const filteredParks = useMemo(
    () => (filterParkId === "all" ? parks : parks.filter((p) => p.id === filterParkId)),
    [parks, filterParkId]
  );

  // Derived collectibles: unlocked items (plant rewards) + food stock
  const unlockedItemIds = useMemo(
    () => new Set(gardenItems.filter((g) => g.sourceType === "plant").map((g) => g.sourceId)),
    [gardenItems]
  );

  const foodEntries = useMemo(() => {
    return Object.entries(foodInventory)
      .filter(([, count]) => count > 0)
      .map(([plantId, count]) => {
        const plant = parks.flatMap((p) => p.plants).find((pl) => pl.id === plantId);
        const park = parks.find((p) => p.id === plant?.parkId);
        return plant ? { plant, count, themeColor: park?.themeColor ?? "#7C9885" } : null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [foodInventory, parks]);

  const totalPlants = parks.reduce((sum, p) => sum + p.plants.length, 0);
  const totalDiscovered = new Set(discoveries.map((d) => `${d.parkId}/${d.plantId}`)).size;

  return (
    <div className="animate-fade-in px-4 pt-4">
      <header className="mb-4">
        <h1 className="font-display text-3xl text-sage-800">{tr("收藏", "Collection")}</h1>
        <p className="text-sm text-sage-500 mt-1">
          {tr(
            `已收集 ${totalDiscovered} / ${totalPlants} 种植物`,
            `Collected ${totalDiscovered} / ${totalPlants} plants`
          )}
        </p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              "chip",
              tab === t.value ? "chip-active" : "chip-default"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "plants" ? (
        <>
          {/* Park filter chips */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
            <button
              onClick={() => setFilterParkId("all")}
              className={cn(
                "chip whitespace-nowrap",
                filterParkId === "all" ? "chip-active" : "chip-default"
              )}
            >
              {tr("全部", "All")}
            </button>
            {parks.map((park) => (
              <button
                key={park.id}
                onClick={() => setFilterParkId(park.id)}
                className={cn(
                  "chip whitespace-nowrap",
                  filterParkId === park.id ? "chip-active" : "chip-default"
                )}
              >
                {park.name}
              </button>
            ))}
          </div>

          {/* Plant grid per park */}
          <div className="space-y-5">
            {filteredParks.map((park) => {
              const discoveredInPark = park.plants.filter((pl) =>
                isDiscovered(park.id, pl.id)
              ).length;
              return (
                <section key={park.id}>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-serif text-lg text-sage-700">{park.name}</h2>
                    <span className="text-xs text-sage-400">
                      {discoveredInPark}/{park.plants.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {park.plants.map((plant) => {
                      const found = isDiscovered(park.id, plant.id);
                      return found ? (
                        <button
                          key={plant.id}
                          onClick={() => navigate(`/park/${park.id}/discovered/${plant.id}`)}
                          className="card !p-2 flex flex-col items-center active:scale-95 transition-transform"
                        >
                          <div className="w-full aspect-square flex items-center justify-center mb-1">
                            <SvgDisplay svg={plant.fullSvg} className="w-full h-full" />
                          </div>
                          <p className="text-[11px] text-sage-800 truncate w-full text-center font-medium">
                            {plant.name}
                          </p>
                        </button>
                      ) : (
                        <div
                          key={plant.id}
                          className="card !p-2 flex flex-col items-center border-dashed border border-sage-100 bg-cream-200/40"
                        >
                          <div className="w-full aspect-square flex items-center justify-center mb-1 text-sage-200">
                            <Lock className="w-6 h-6" />
                          </div>
                          <p className="text-[11px] text-sage-300 w-full text-center">{tr("待发现", "Undiscovered")}</p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      ) : tab === "items" ? (
        <>
          {/* Plant rewards (rarity-based collectibles) */}
          <section className="mb-5">
            <h2 className="font-serif text-lg text-sage-700 mb-2">{tr("植物礼物", "Plant Gifts")}</h2>
            {parks.flatMap((p) =>
              p.plants
                .filter((pl) => unlockedItemIds.has(pl.id))
                .map((pl) => ({ plant: pl, park: p }))
            ).length === 0 ? (
              <div className="card text-center py-8">
                <Leaf className="w-8 h-8 text-sage-300 mx-auto mb-2" />
                <p className="text-sm text-sage-500">{tr("还没有收藏品", "No collectibles yet")}</p>
                <p className="text-xs text-sage-400 mt-1">
                  {tr(
                    "发现植物时会解锁对应的自然礼物",
                    "Discover plants to unlock their nature gifts"
                  )}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2.5">
                {parks.flatMap((p) =>
                  p.plants
                    .filter((pl) => unlockedItemIds.has(pl.id))
                    .map((pl) => ({ plant: pl, park: p }))
                ).map(({ plant, park }) => {
                  const rarity = getItemProperty(plant.id).rarity;
                  const rarityNames = {
                    common: tr("食物", "Food"),
                    rare: tr("服饰", "Clothing"),
                    epic: tr("装饰", "Decor"),
                  };
                  return (
                    <button
                      key={`${park.id}-${plant.id}`}
                      onClick={() => navigate("/garden")}
                      className="card !p-2 flex flex-col items-center active:scale-95 transition-transform"
                    >
                      <div className="w-full aspect-square flex items-center justify-center mb-1">
                        <SvgDisplay svg={plant.itemIconSvg || plant.fullSvg} className="w-full h-full" />
                      </div>
                      <p className="text-[11px] text-sage-800 truncate w-full text-center font-medium">
                        {plant.name}
                      </p>
                      <span
                        className="text-[10px] mt-0.5"
                        style={{ color: rarityColor(rarity) }}
                      >
                        {rarityNames[rarity]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Food inventory */}
          {foodEntries.length > 0 && (
            <section className="mb-5">
              <h2 className="font-serif text-lg text-sage-700 mb-2">{tr("食物库存", "Food Stash")}</h2>
              <div className="card divide-y divide-sage-50">
                {foodEntries.map(({ plant, count, themeColor }) => (
                  <div key={plant.id} className="flex items-center gap-3 py-2 first:pt-0 last:pb-0">
                    <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: `${themeColor}0d` }}>
                      <SvgDisplay svg={plant.itemIconSvg || plant.fullSvg} className="w-full h-full" />
                    </div>
                    <p className="text-sm text-sage-700 flex-1 truncate">{plant.name}</p>
                    <span className="text-sm text-sage-500">× {count}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Garden CTA */}
          <button
            onClick={() => navigate("/garden")}
            className="card w-full flex items-center gap-3 text-left active:scale-[0.99] transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center flex-shrink-0">
              <Home className="w-5 h-5 text-sage-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sage-800">{tr("ParkBuddy 小屋", "ParkBuddy Home")}</p>
              <p className="text-xs text-sage-400 mt-0.5">
                {tr(
                  "用食物和装饰陪伴你的角色",
                  "Keep your buddy company with food and decor"
                )}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-sage-300 flex-shrink-0" />
          </button>
        </>
      ) : (
        <>
          {/* Submitted daily tip tasks */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-serif text-lg text-sage-700">{tr("自然小发现收藏", "Little Nature Finds")}</h2>
              <span className="text-xs text-sage-400">
                {tr(`${tipRecords.length} 条`, `${tipRecords.length} entries`)}
              </span>
            </div>
            <p className="text-xs text-sage-400 mb-3">
              {tr(
                "完成首页「今日自然体验」的小任务后，散步步数、照片和观察都会收藏在这里",
                "Finish the little tasks in “Today's Nature Moment” on the home page — walks, photos and observations are collected here"
              )}
            </p>
            {tipRecords.length === 0 ? (
              <div className="card text-center py-8">
                <Footprints className="w-8 h-8 text-sage-300 mx-auto mb-2" />
                <p className="text-sm text-sage-500">{tr("还没有小发现收藏", "No little finds yet")}</p>
                <p className="text-xs text-sage-400 mt-1">
                  {tr(
                    "去首页接受今日的自然小任务试试吧（完全可选）",
                    "Try today's little nature task from the home page (totally optional)"
                  )}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2.5">
                {[...tipRecords]
                  .sort((a, b) => b.ts - a.ts)
                  .map((r) => (
                    <TipRecordTile key={r.id} record={r} />
                  ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
