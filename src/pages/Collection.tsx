// Collection — plant encyclopedia (discovered vs undiscovered) + collectibles.
// Route: /collection
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Leaf, Home, ChevronRight } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import SvgDisplay from "@/components/SvgDisplay";
import { getItemProperty, rarityColor } from "@/data/itemProperties";
import { cn } from "@/lib/utils";

type CollectionTab = "plants" | "items";

const TABS: { value: CollectionTab; label: string }[] = [
  { value: "plants", label: "植物图鉴" },
  { value: "items", label: "自然收藏品" },
];

export default function Collection() {
  const navigate = useNavigate();
  const parks = useAppStore((s) => s.parks);
  const discoveries = useAppStore((s) => s.discoveries);
  const gardenItems = useAppStore((s) => s.gardenItems);
  const foodInventory = useAppStore((s) => s.foodInventory);

  const [tab, setTab] = useState<CollectionTab>("plants");
  const [filterParkId, setFilterParkId] = useState<string>("all");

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
        <h1 className="font-display text-3xl text-sage-800">收藏</h1>
        <p className="text-sm text-sage-500 mt-1">
          已收集 {totalDiscovered} / {totalPlants} 种植物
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
              全部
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
                          <p className="text-[11px] text-sage-300 w-full text-center">待发现</p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      ) : (
        <>
          {/* Plant rewards (rarity-based collectibles) */}
          <section className="mb-5">
            <h2 className="font-serif text-lg text-sage-700 mb-2">植物礼物</h2>
            {parks.flatMap((p) =>
              p.plants
                .filter((pl) => unlockedItemIds.has(pl.id))
                .map((pl) => ({ plant: pl, park: p }))
            ).length === 0 ? (
              <div className="card text-center py-8">
                <Leaf className="w-8 h-8 text-sage-300 mx-auto mb-2" />
                <p className="text-sm text-sage-500">还没有收藏品</p>
                <p className="text-xs text-sage-400 mt-1">
                  发现植物时会解锁对应的自然礼物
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
                  const rarityNames = { common: "食物", rare: "服饰", epic: "装饰" };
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
              <h2 className="font-serif text-lg text-sage-700 mb-2">食物库存</h2>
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
              <p className="text-sm font-medium text-sage-800">ParkBuddy 小屋</p>
              <p className="text-xs text-sage-400 mt-0.5">
                用食物和装饰陪伴你的角色
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-sage-300 flex-shrink-0" />
          </button>
        </>
      )}
    </div>
  );
}
