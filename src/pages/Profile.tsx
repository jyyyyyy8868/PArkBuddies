// Profile — user info / ParkBuddy growth / achievements / permissions /
// research test data / demo mode / data management
// Route: /profile
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Sprout,
  Flower2,
  Navigation,
  Camera,
  Info,
  Trash2,
  ChevronRight,
  Sparkles,
  Home,
  Download,
  Trophy,
  Footprints,
  X,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore } from "@/store/useVisitStore";
import { useResearchStore } from "@/store/useResearchStore";
import { exportEventsCsv, exportFeedbackCsv } from "@/lib/researchExport";
import { computeAchievements, ACHIEVEMENT_CATEGORY_META, type Achievement, type AchievementCategory } from "@/lib/achievements";
import { getGrowthStage } from "@/lib/buddyGrowth";
import { formatDuration } from "@/lib/visitUtils";
import DemoBadge from "@/components/DemoBadge";
import LangToggle from "@/components/LangToggle";
import { useTr, useLang, trPark } from "@/i18n";
import { PENDING_REAL_SERVICES } from "@/services/serviceFactory";
import { cn } from "@/lib/utils";

/** localStorage key: achievement ids the user has already been shown as unlocked */
const ACHIEVEMENTS_SEEN_KEY = "park-buddies-achievements-seen";

function loadSeenIds(): Set<string> {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_SEEN_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

/** Category accent colors (aligned with the sage/cream/earth/honey palette) */
const CATEGORY_COLORS: Record<AchievementCategory, string> = {
  footprint: "#7C9885",
  time: "#e0c44a",
  moment: "#a0845c",
  curiosity: "#bda884",
};

const CATEGORY_ORDER: AchievementCategory[] = ["footprint", "time", "moment", "curiosity"];

/** Celebration lines shown in the unlock modal (zh/en pairs) */
const UNLOCK_LINES: { zh: string; en: string }[] = [
  { zh: "你的自然时光被记住了 🌿", en: "Your time in nature has been remembered 🌿" },
  { zh: "小小的坚持，正在慢慢发光 ✨", en: "Your quiet persistence is beginning to glow ✨" },
  { zh: "又一枚徽章找到了它的主人 💚", en: "Another badge has found its owner 💚" },
  { zh: "自然替你把这一刻收藏好了 🍃", en: "Nature has tucked this moment away for you 🍃" },
];

/** Split an array into fixed-size rows (for the badge wall shelves) */
function chunk<T>(arr: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    rows.push(arr.slice(i, i + size));
  }
  return rows;
}

// ---------------------------------------------------------------------------
// Badge wall — wooden shelves displaying all badges (earned = lit up,
// pending = dashed empty slot), like a sticker album on the wall.
// ---------------------------------------------------------------------------
function BadgeWall({
  items,
  freshIds,
  onTap,
}: {
  items: Achievement[];
  freshIds: Set<string>;
  onTap: (a: Achievement) => void;
}) {
  const tr = useTr();
  const litCount = items.filter((a) => a.unlocked).length;
  const rows = chunk(items, 4);
  return (
    <div className="rounded-3xl p-4 mb-4 border border-earth-200/60 bg-gradient-to-b from-honey-200/40 via-cream-200/60 to-cream-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-lg text-sage-800">
          {tr("🏅 我的徽章墙", "🏅 My Badge Wall")}
        </h3>
        <span className="text-xs text-sage-500">
          {tr(`已点亮 ${litCount}/${items.length}`, `Lit ${litCount}/${items.length}`)}
        </span>
      </div>

      {litCount === 0 && (
        <p className="text-xs text-sage-400 text-center py-2 mb-1">
          {tr(
            "还没有徽章亮起——去公园走一走，第一枚就会亮起来 ✨",
            "No badges are lit yet — take a walk in the park and the first one will light up ✨"
          )}
        </p>
      )}

      <div className="space-y-1.5">
        {rows.map((row, ri) => (
          <div key={ri}>
            <div className="flex justify-around gap-1 pt-1.5 pb-1">
              {row.map((a) => (
                <button
                  key={a.id}
                  onClick={() => onTap(a)}
                  className="relative active:scale-90 transition-transform"
                  title={`${a.name} · ${a.unlocked ? tr("已解锁", "unlocked") : tr("未解锁", "locked")}`}
                >
                  <span
                    className={cn(
                      "w-14 h-14 rounded-full border-2 flex items-center justify-center text-2xl relative overflow-hidden",
                      a.unlocked ? "shadow-card" : "bg-white/30 border-dashed border-sage-200"
                    )}
                    style={
                      a.unlocked
                        ? {
                            backgroundColor: `${CATEGORY_COLORS[a.category]}2e`,
                            borderColor: `${CATEGORY_COLORS[a.category]}77`,
                          }
                        : undefined
                    }
                  >
                    <span className={cn(!a.unlocked && "opacity-20 grayscale")}>{a.icon}</span>
                    {a.unlocked && (
                      <span className="pointer-events-none absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shine" />
                    )}
                  </span>
                  {freshIds.has(a.id) && (
                    <span className="absolute -top-0.5 -right-0.5 text-[8px] px-1 py-0.5 rounded-full bg-honey-400 text-sage-900 font-bold animate-pop-in">
                      NEW
                    </span>
                  )}
                  <span
                    className={cn(
                      "block text-[9px] mt-1 w-16 truncate",
                      a.unlocked ? "text-sage-600 font-medium" : "text-sage-300"
                    )}
                  >
                    {a.name}
                  </span>
                </button>
              ))}
            </div>
            {/* Wooden shelf under each row */}
            <div className="h-2.5 rounded-full bg-gradient-to-b from-earth-200 to-earth-300/70 shadow-sm mx-1" />
          </div>
        ))}
      </div>

      <p className="text-[10px] text-sage-300 text-center mt-3">
        {tr(
          "点亮一枚就会挂上墙 · 空位是还没发生的美好",
          "Each lit badge hangs on the wall · the empty spots are moments yet to come"
        )}
      </p>
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const tr = useTr();
  const lang = useLang();
  const user = useAppStore((s) => s.user);
  const setNickname = useAppStore((s) => s.setNickname);
  const discoveries = useAppStore((s) => s.discoveries);
  const gardenItems = useAppStore((s) => s.gardenItems);
  const growthPoints = useAppStore((s) => s.growthPoints);
  const parks = useAppStore((s) => s.parks);
  const locationRequested = useAppStore((s) => s.locationRequested);
  const userLocation = useAppStore((s) => s.userLocation);
  const locationLoading = useAppStore((s) => s.locationLoading);
  const requestLocation = useAppStore((s) => s.requestLocation);
  const deleteAllData = useAppStore((s) => s.deleteAllData);

  const visits = useVisitStore((s) => s.visits);
  const researchEvents = useResearchStore((s) => s.events);
  const researchFeedback = useResearchStore((s) => s.feedback);
  const researchConsent = useResearchStore((s) => s.consent);
  const setConsent = useResearchStore((s) => s.setConsent);
  const clearResearch = useResearchStore((s) => s.clearResearch);

  const totalSeconds = visits.reduce((sum, v) => sum + v.durationSeconds, 0);

  // ParkBuddy growth per park (only parks with points or unlocked buddies)
  const growthEntries = Object.entries(growthPoints ?? {})
    .map(([parkId, points]) => ({
      park: parks.find((p) => p.id === parkId),
      points,
      growth: getGrowthStage(points),
    }))
    .filter((e) => e.park)
    .sort((a, b) => b.points - a.points);

  const achievements = computeAchievements({
    visits,
    discoveries,
    gardenItems,
    researchEvents,
  });
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  // ---- Achievement celebration & NEW badges ----
  const [seenIds, setSeenIds] = useState<Set<string>>(() => loadSeenIds());
  const [celebrating, setCelebrating] = useState<Achievement[] | null>(null);
  const [celebrationLineIdx, setCelebrationLineIdx] = useState(0);
  const [wiggleId, setWiggleId] = useState<string | null>(null);
  // Currently viewed achievement detail (bottom sheet)
  const [detailItem, setDetailItem] = useState<Achievement | null>(null);

  // Freshly unlocked since last visit to this page (used for NEW ribbons)
  const freshIds = new Set(
    achievements.filter((a) => a.unlocked && !seenIds.has(a.id)).map((a) => a.id)
  );

  // On first mount: if there are unseen unlocked badges, throw a celebration
  useEffect(() => {
    const fresh = achievements.filter((a) => a.unlocked && !loadSeenIds().has(a.id));
    if (fresh.length > 0) {
      setCelebrating(fresh);
      setCelebrationLineIdx(Math.floor(Math.random() * UNLOCK_LINES.length));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleClaimBadges() {
    const all = new Set<string>(seenIds);
    achievements.forEach((a) => {
      if (a.unlocked) all.add(a.id);
    });
    try {
      localStorage.setItem(ACHIEVEMENTS_SEEN_KEY, JSON.stringify([...all]));
    } catch {
      // ignore
    }
    setSeenIds(all);
    setCelebrating(null);
  }

  function handleBadgeTap(a: Achievement) {
    setDetailItem(a);
    if (a.unlocked) {
      setWiggleId(a.id);
      window.setTimeout(() => setWiggleId(null), 700);
    }
  }

  const [editing, setEditing] = useState(false);
  const [nicknameValue, setNicknameValue] = useState(user.nickname);
  const [deleting, setDeleting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  useEffect(() => {
    if (!editing) setNicknameValue(user.nickname);
  }, [user.nickname, editing]);

  function handleSaveNickname() {
    const trimmed = nicknameValue.trim();
    if (trimmed && trimmed !== user.nickname) {
      setNickname(trimmed);
    }
    setEditing(false);
  }

  async function handleDeleteData() {
    const confirmed = window.confirm(
      tr(
        "确定要删除所有个人记录吗？\n此操作无法撤销，包括探索记录、照片、访园日记和角色成长。",
        "Delete all personal records?\nThis cannot be undone — discoveries, photos, visit journals and buddy growth will all be removed."
      )
    );
    if (confirmed) {
      setDeleting(true);
      try {
        await deleteAllData();
      } catch {
        // Ignore errors
      }
      setDeleting(false);
    }
  }

  let locationState: "off" | "demo" | "on" = "off";
  if (locationRequested && userLocation) {
    locationState = userLocation.isDemo ? "demo" : "on";
  }
  const locationStatus =
    locationState === "off"
      ? tr("未开启", "Off")
      : locationState === "demo"
      ? tr("演示", "Demo")
      : tr("已开启", "On");

  const statCards = [
    {
      icon: Footprints,
      label: tr("自然时长", "Time in nature"),
      value: formatDuration(totalSeconds).replace("不足1分钟", "<1分钟"),
      color: "#7C9885",
    },
    {
      icon: Sprout,
      label: tr("发现植物", "Plants found"),
      value: discoveries.length,
      color: "#a0845c",
    },
    {
      icon: Trophy,
      label: tr("已解锁成就", "Achievements unlocked"),
      value: `${unlockedCount}/${achievements.length}`,
      color: "#F0D77B",
    },
  ];

  return (
    <div className="animate-fade-in px-4 pt-4 space-y-4">
      {/* Header */}
      <header>
        <h1 className="font-display text-3xl text-sage-800">{tr("我的", "Me")}</h1>
      </header>

      {/* User card */}
      <section className="card">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center flex-shrink-0">
            <Flower2 className="w-8 h-8 text-sage-400" />
          </div>
          <div className="flex-1 min-w-0">
            {editing ? (
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={nicknameValue}
                  onChange={(e) => setNicknameValue(e.target.value)}
                  onBlur={handleSaveNickname}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveNickname();
                    if (e.key === "Escape") setEditing(false);
                  }}
                  maxLength={16}
                  className="flex-1 px-3 py-1.5 rounded-full bg-cream-100 text-sage-800 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-sage-200"
                />
              </div>
            ) : (
              <button
                onClick={() => setEditing(true)}
                className="font-display text-xl text-sage-800 hover:underline text-left"
              >
                {user.nickname}
              </button>
            )}
            <p className="text-xs text-sage-400 mt-1">{tr("点击昵称可以修改", "Tap your nickname to edit it")}</p>
            <p className="text-xs text-sage-300 mt-0.5 truncate">
              ID: {user.id}
            </p>
          </div>
        </div>
      </section>

      {/* Stats cards */}
      <section className="grid grid-cols-3 gap-2">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card text-center !p-3">
              <Icon className="w-5 h-5 mx-auto mb-1" style={{ color: card.color }} />
              <p className="font-display text-xl text-sage-800">{card.value}</p>
              <p className="text-xs text-sage-500 mt-0.5">{card.label}</p>
            </div>
          );
        })}
      </section>

      {/* Language */}
      <section className="card">
        <div className="flex items-center justify-between">
          <p className="text-sm text-sage-700">{tr("语言 Language", "Language")}</p>
          <LangToggle />
        </div>
      </section>

      {/* ParkBuddy growth */}
      <section className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-base text-sage-700">
            {tr("ParkBuddy 成长记录", "ParkBuddy Growth")}
          </h2>
          <button
            onClick={() => navigate("/garden")}
            className="text-xs text-sage-400 flex items-center"
          >
            <Home className="w-3.5 h-3.5 mr-0.5" />
            {tr("去小屋", "Go to Garden")}
          </button>
        </div>
        {growthEntries.length === 0 ? (
          <p className="text-xs text-sage-400">
            {tr(
              "完成公园访问、发现植物或记录自然瞬间，你的伙伴就会慢慢成长（永远不会倒退）",
              "Visit parks, discover plants or record nature moments — your buddies will grow little by little (and never go backwards)"
            )}
          </p>
        ) : (
          <div className="space-y-3">
            {growthEntries.map(({ park, points, growth }) => (
              <div key={park!.id} className="flex items-center gap-3">
                <span className="text-xl flex-shrink-0">{growth.stage.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-sage-800 truncate">
                      {trPark(park!, lang).name} · {growth.stage.name}
                    </p>
                    <span className="text-xs text-sage-400 flex-shrink-0">
                      {tr(`${points} 点`, `${points} pts`)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-sage-50 overflow-hidden mt-1">
                    <div
                      className="h-full rounded-full bg-sage-400"
                      style={{ width: `${Math.max(4, growth.progressPct)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Achievements */}
      <section className="card">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-serif text-base text-sage-700">
            {tr("成就与里程碑", "Achievements & Milestones")}
          </h2>
          <span className="text-xs text-sage-500 font-medium">
            {unlockedCount}/{achievements.length}
          </span>
        </div>
        <p className="text-xs text-sage-400 mb-4">
          {tr("悄悄记录你的每一步，不催你、不评比", "Quietly noting every step — no rushing, no rankings")}
        </p>

        {/* Badge wall showcase */}
        <BadgeWall items={achievements} freshIds={freshIds} onTap={handleBadgeTap} />

        <div className="space-y-4">
          {CATEGORY_ORDER.map((category) => {
            const meta = ACHIEVEMENT_CATEGORY_META[category];
            const color = CATEGORY_COLORS[category];
            const items = achievements.filter((a) => a.category === category);
            const catUnlocked = items.filter((a) => a.unlocked).length;
            return (
              <div key={category}>
                {/* Category header */}
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-sm">{meta.icon}</span>
                  <span className="text-xs font-medium text-sage-700">{lang === "en" ? (meta.labelEn ?? meta.label) : meta.label}</span>
                  <span className="text-[10px] text-sage-300">{lang === "en" ? (meta.hintEn ?? meta.hint) : meta.hint}</span>
                  <span className="ml-auto text-[10px] text-sage-400 flex-shrink-0">
                    {catUnlocked}/{items.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {items.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => handleBadgeTap(a)}
                      className={cn(
                        "relative text-left rounded-2xl p-3 border transition-all overflow-hidden active:scale-[0.97]",
                        a.unlocked
                          ? "border shadow-card"
                          : "bg-cream-200/40 border-dashed border-sage-100"
                      )}
                      style={
                        a.unlocked
                          ? { backgroundColor: `${color}14`, borderColor: `${color}55` }
                          : undefined
                      }
                    >
                      {/* Shine sweep on unlocked badges */}
                      {a.unlocked && (
                        <div className="pointer-events-none absolute inset-0">
                          <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shine" />
                        </div>
                      )}

                      {/* NEW ribbon for freshly unlocked badges */}
                      {freshIds.has(a.id) && (
                        <span className="absolute top-1.5 right-1.5 text-[9px] px-1.5 py-0.5 rounded-full bg-honey-400 text-sage-900 font-medium animate-pop-in">
                          NEW
                        </span>
                      )}

                      <span
                        className={cn(
                          "text-2xl block mb-1",
                          !a.unlocked && "opacity-25 grayscale",
                          wiggleId === a.id && "animate-wiggle inline-block"
                        )}
                      >
                        {a.icon}
                      </span>
                      <p
                        className={cn(
                          "text-xs font-medium truncate",
                          a.unlocked ? "text-sage-800" : "text-sage-400"
                        )}
                      >
                        {a.name}
                      </p>

                      {a.unlocked ? (
                        <p className="text-[10px] mt-0.5" style={{ color: `${color}` }}>
                          {tr("已解锁 · 点我看看", "Unlocked · tap to view")}
                        </p>
                      ) : (
                        <>
                          <p className="text-[10px] text-sage-400 truncate mt-0.5">{a.desc}</p>
                          {/* Progress bar */}
                          <div className="h-1.5 rounded-full bg-sage-100 overflow-hidden mt-2">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${Math.max(3, Math.min(100, (a.current / a.target) * 100))}%`,
                                backgroundColor: `${color}99`,
                              }}
                            />
                          </div>
                          <p className="text-[10px] text-sage-400 mt-1">{a.progressLabel}</p>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement unlock celebration modal */}
      {celebrating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-8">
          <div className="absolute inset-0 bg-sage-900/45" />
          <div className="relative w-full max-w-[330px] bg-cream-100 rounded-3xl p-6 shadow-float animate-pop-in text-center">
            <div className="text-4xl mb-2 animate-breathe">🎉</div>
            <h3 className="font-display text-xl text-sage-800">
              {tr(
                `解锁了 ${celebrating.length} 枚新徽章`,
                `Unlocked ${celebrating.length} new badge${celebrating.length === 1 ? "" : "s"}`
              )}
            </h3>
            <p className="text-xs text-sage-500 mt-1 mb-4">
              {tr(UNLOCK_LINES[celebrationLineIdx].zh, UNLOCK_LINES[celebrationLineIdx].en)}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-5">
              {celebrating.map((a) => (
                <div key={a.id} className="w-[72px]">
                  <div
                    className="w-14 h-14 mx-auto rounded-full border flex items-center justify-center text-2xl animate-pop-in"
                    style={{
                      backgroundColor: `${CATEGORY_COLORS[a.category]}1f`,
                      borderColor: `${CATEGORY_COLORS[a.category]}66`,
                    }}
                  >
                    {a.icon}
                  </div>
                  <p className="text-[11px] text-sage-700 mt-1 truncate">{a.name}</p>
                </div>
              ))}
            </div>
            <button onClick={handleClaimBadges} className="btn-secondary w-full !py-2.5 text-sm">
              {tr("收下徽章", "Keep them")}
            </button>
          </div>
        </div>
      )}

      {/* Achievement detail bottom sheet */}
      {detailItem && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/30" onClick={() => setDetailItem(null)} aria-label={tr("关闭", "Close")} />
          <div className="relative w-full max-w-[440px] bg-cream-100 rounded-t-3xl px-5 pt-5 pb-8 animate-pop-in">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-sage-400 flex items-center gap-1">
                {ACHIEVEMENT_CATEGORY_META[detailItem.category].icon}
                {lang === "en"
                  ? (ACHIEVEMENT_CATEGORY_META[detailItem.category].labelEn ?? ACHIEVEMENT_CATEGORY_META[detailItem.category].label)
                  : ACHIEVEMENT_CATEGORY_META[detailItem.category].label}
              </span>
              <button onClick={() => setDetailItem(null)} aria-label={tr("关闭", "Close")} className="p-1 text-sage-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col items-center text-center">
              <div
                className={cn(
                  "w-20 h-20 rounded-full border-2 flex items-center justify-center text-4xl mb-3",
                  !detailItem.unlocked && "grayscale opacity-60"
                )}
                style={{
                  backgroundColor: `${CATEGORY_COLORS[detailItem.category]}1f`,
                  borderColor: `${CATEGORY_COLORS[detailItem.category]}66`,
                }}
              >
                {detailItem.icon}
              </div>
              <h3 className="font-display text-xl text-sage-800">{detailItem.name}</h3>
              <p className="text-sm text-sage-500 mt-1.5 max-w-[260px]">{detailItem.desc}</p>

              {detailItem.unlocked ? (
                <div className="mt-4 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: `${CATEGORY_COLORS[detailItem.category]}1f`,
                    color: CATEGORY_COLORS[detailItem.category],
                  }}
                >
                  {tr("✓ 已解锁", "✓ Unlocked")}{freshIds.has(detailItem.id) ? " · NEW" : ""}
                </div>
              ) : (
                <div className="w-full max-w-[260px] mt-4">
                  <div className="h-2 rounded-full bg-sage-100 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.max(3, Math.min(100, (detailItem.current / detailItem.target) * 100))}%`,
                        backgroundColor: `${CATEGORY_COLORS[detailItem.category]}aa`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-sage-500 mt-2">
                    {tr(`当前进度 ${detailItem.progressLabel}`, `Progress: ${detailItem.progressLabel}`)}
                  </p>
                </div>
              )}
            </div>

            <p className="text-[11px] text-sage-300 text-center mt-5">
              {detailItem.unlocked
                ? tr("这枚徽章记录了你在自然里的一段真实时光", "This badge holds a real moment you spent in nature")
                : tr("慢慢来，它会在合适的时候出现", "Take your time — it will appear when the moment is right")}
            </p>
          </div>
        </div>
      )}

      {/* Research / user testing data */}
      <section className="card">
        <h2 className="font-serif text-base text-sage-700 mb-2">{tr("用户测试数据", "User Testing Data")}</h2>
        <p className="text-xs text-sage-400 mb-3">
          {tr(
            "在获得测试者同意后，匿名记录本地使用行为（访问、识别、提示、问卷），仅用于设计研究，可随时导出或清空。",
            "With testers' consent, anonymous local usage (visits, identifications, tips, surveys) is recorded — for design research only. Export or clear it anytime."
          )}
        </p>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-sage-700">{tr("记录使用数据", "Record usage data")}</p>
          <button
            onClick={() => setConsent(!researchConsent)}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative",
              researchConsent ? "bg-sage-400" : "bg-cream-300"
            )}
            aria-label={tr("切换记录开关", "Toggle data recording")}
          >
            <span
              className={cn(
                "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all",
                researchConsent ? "left-[22px]" : "left-0.5"
              )}
            />
          </button>
        </div>
        <div className="flex gap-3 text-sm text-sage-600 mb-3">
          <span>{tr(`行为事件 ${researchEvents.length} 条`, `${researchEvents.length} behavior events`)}</span>
          <span>{tr(`反馈问卷 ${researchFeedback.length} 份`, `${researchFeedback.length} survey responses`)}</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportEventsCsv}
            className="btn-secondary flex-1 !py-2 text-xs"
            disabled={researchEvents.length === 0}
          >
            <Download className="w-3.5 h-3.5" />
            {tr("导出行为 CSV", "Export behavior CSV")}
          </button>
          <button
            onClick={exportFeedbackCsv}
            className="btn-secondary flex-1 !py-2 text-xs"
            disabled={researchFeedback.length === 0}
          >
            <Download className="w-3.5 h-3.5" />
            {tr("导出问卷 CSV", "Export survey CSV")}
          </button>
        </div>
        {(researchEvents.length > 0 || researchFeedback.length > 0) && (
          <button
            onClick={() => {
              if (window.confirm(tr("确定清空测试数据？此操作无法撤销。", "Clear all test data? This cannot be undone."))) {
                clearResearch();
              }
            }}
            className="btn-ghost w-full text-xs text-sage-400 mt-2"
          >
            {tr("清空测试数据", "Clear test data")}
          </button>
        )}
      </section>

      {/* Permission management */}
      <section className="card">
        <h2 className="font-serif text-base text-sage-700 mb-3">{tr("权限管理", "Permissions")}</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Navigation className="w-4 h-4 text-sage-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm text-sage-700">{tr("定位", "Location")}</p>
                <p className="text-xs text-sage-400">
                  {tr(
                    "仅前台定位，不后台追踪 · 不开启也能手动选择公园",
                    "Foreground location only, no background tracking · you can still choose a park manually"
                  )}
                </p>
              </div>
            </div>
            <span
              className={cn(
                "text-xs flex-shrink-0",
                locationState === "off"
                  ? "text-sage-400"
                  : locationState === "demo"
                  ? "text-honey-500"
                  : "text-sage-600"
              )}
            >
              {locationLoading ? tr("定位中…", "Locating…") : locationStatus}
            </span>
          </div>
          {!locationRequested && (
            <button
              onClick={() => requestLocation()}
              className="btn-secondary text-sm w-full !py-2"
              disabled={locationLoading}
            >
              <Navigation className="w-4 h-4" />
              {tr("开启定位", "Turn on location")}
            </button>
          )}
          <div className="flex items-center justify-between pt-3 border-t border-sage-100">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Camera className="w-4 h-4 text-sage-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm text-sage-700">{tr("相机", "Camera")}</p>
                <p className="text-xs text-sage-400">{tr("拍照识别植物时按需授权", "Asked only when you photograph a plant")}</p>
              </div>
            </div>
            <span className="text-xs text-sage-400 flex-shrink-0">{tr("按需", "On demand")}</span>
          </div>
        </div>
      </section>

      {/* Demo mode */}
      <section className="card">
        <div className="flex items-center gap-2 mb-3">
          <DemoBadge label={tr("演示模式", "Demo mode")} />
          <h2 className="font-serif text-base text-sage-700">
            {tr("以下能力使用演示数据", "The following run on demo data")}
          </h2>
        </div>
        <div className="space-y-2">
          {PENDING_REAL_SERVICES.map((service) => (
            <div
              key={service.configKey}
              className="flex items-start gap-2 py-2 border-b border-sage-50 last:border-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-honey-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-sage-700 font-medium">{service.name}</p>
                <p className="text-xs text-sage-400 mt-0.5">{service.description}</p>
                <p className="text-xs text-sage-300 mt-0.5">
                  Config key: {service.configKey}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-sage-400 mt-3 italic">
          {tr(
            "接入真实识别服务后，验证与奖励判定将交由服务端处理",
            "Once real identification services are connected, verification and rewards will be handled server-side"
          )}
        </p>
      </section>

      {/* Data management */}
      <section className="card">
        <h2 className="font-serif text-base text-sage-700 mb-3">{tr("数据管理", "Data")}</h2>
        <button
          onClick={handleDeleteData}
          disabled={deleting}
          className="btn-secondary w-full !bg-red-50 !text-red-600 hover:!bg-red-100"
        >
          <Trash2 className="w-4 h-4" />
          {deleting ? tr("删除中…", "Deleting…") : tr("删除所有个人记录", "Delete all personal records")}
        </button>
        <p className="text-xs text-sage-400 mt-2">
          {tr(
            "此操作无法撤销，包括探索记录、照片、访园日记和角色成长",
            "This cannot be undone — discoveries, photos, visit journals and buddy growth will all be removed"
          )}
        </p>
      </section>

      {/* About */}
      <section className="card text-center">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <Info className="w-4 h-4 text-sage-400" />
          <h2 className="font-display text-lg text-sage-800">Park Buddies</h2>
        </div>
        <p className="text-sm text-sage-600">{tr("你不必刻意寻找自然，它一直都在", "You never have to seek out nature — it has always been here")}</p>
        <p className="text-xs text-sage-400 mt-2">V2.0 · Demo Version</p>
      </section>
    </div>
  );
}
