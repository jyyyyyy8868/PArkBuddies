// Home — ParkBuddy companion, start park visit, today's nature experience,
// optional serendipitous tips, recent discoveries.
// Route: /home
import { useMemo, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Footprints,
  ChevronRight,
  Sparkles,
  RefreshCcw,
  X,
  Navigation,
  Timer,
  Leaf,
  Gift,
  Camera,
  MessageCircle,
} from "lucide-react";
import BuddyChat from "@/components/BuddyChat";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore, liveVisitMs } from "@/store/useVisitStore";
import { useResearchStore } from "@/store/useResearchStore";
import { useTipStore, type TipRecord } from "@/store/useTipStore";
import { useStepCounter } from "@/hooks/useStepCounter";
import { savePhoto, getPhotoURL } from "@/services/photoStorage";
import { getGrowthStage } from "@/lib/buddyGrowth";
import { getDailyTip, getRandomTip, tipAction, tipText, NATURE_TIPS, type NatureTip, type TipAction } from "@/lib/natureTips";
import { formatDuration, todayStr } from "@/lib/visitUtils";
import { locationService } from "@/services/serviceFactory";
import { cn } from "@/lib/utils";
import { useTr, useLang, useParks } from "@/i18n";
import LangToggle from "@/components/LangToggle";

/** localStorage key for in-progress daily tip (surprise task) */
const TIP_PROGRESS_KEY = "park-buddies-tip-progress";

/** ParkBuddy's surprise feedback lines shown when a tip is completed */
const BUDDY_CHEERS = [
  "你注意到的每一片叶子，我都想听听它的故事 🌿",
  "哇，你真的去看了！这就是我们相遇的方式 ✨",
  "今天的你，比昨天更靠近自然一点点 🌱",
  "谢谢你替我看了这一眼风景 🍃",
  "小小的发现，积攒起来就是大大的陪伴 💚",
];

const BUDDY_CHEERS_EN = [
  "I'd love to hear the story of every leaf you notice 🌿",
  "Wow, you really went to look — that's how we meet ✨",
  "Today you're a little closer to nature than yesterday 🌱",
  "Thank you for taking in that view for me 🍃",
  "Little discoveries add up into big companionship 💚",
];

/** English names for buddy growth stages (source of truth: lib/buddyGrowth) */
const STAGE_NAME_EN: Record<string, string> = {
  "小种子": "Little Seed",
  "嫩芽": "Sprout",
  "新叶": "New Leaf",
  "绽放": "In Bloom",
  "小树林": "Little Grove",
};

// ---------------------------------------------------------------------------
// Recent discovery card (small thumbnail)
// ---------------------------------------------------------------------------
function RecentDiscovery({ discoveryId }: { discoveryId: string }) {
  const discovery = useAppStore(
    (s) => s.discoveries.find((d) => d.id === discoveryId)
  );
  const parks = useParks();
  const [photoURL, setPhotoURL] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (discovery) {
      getPhotoURL(discovery.photoBlobId).then((url) => {
        if (active && url) setPhotoURL(url);
      });
    }
    return () => {
      active = false;
    };
  }, [discovery]);

  if (!discovery) return null;
  const park = parks.find((p) => p.id === discovery.parkId);
  const plant = park?.plants.find((p) => p.id === discovery.plantId);
  if (!park || !plant) return null;

  return (
    <div className="w-28 flex-shrink-0">
      <div className="w-28 h-28 rounded-2xl overflow-hidden bg-cream-200 mb-1.5">
        {photoURL ? (
          <img src={photoURL} alt={plant.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Leaf className="w-6 h-6 text-sage-300" />
          </div>
        )}
      </div>
      <p className="text-xs text-sage-800 truncate font-medium">{plant.name}</p>
      <p className="text-[10px] text-sage-400 truncate">{park.name}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Park selection sheet (start visit manually or via location)
// ---------------------------------------------------------------------------
function ParkSelectSheet({
  onClose,
  onStart,
}: {
  onClose: () => void;
  onStart: (parkId: string) => void;
}) {
  const parks = useParks();
  const tr = useTr();
  const userLocation = useAppStore((s) => s.userLocation);
  const locationLoading = useAppStore((s) => s.locationLoading);
  const requestLocation = useAppStore((s) => s.requestLocation);

  // Detect which park (if any) the current location is inside
  const detectedParkId = useMemo(() => {
    if (!userLocation) return null;
    for (const park of parks) {
      if (locationService.isInParkRange(userLocation.lng, userLocation.lat, park)) {
        return park.id;
      }
    }
    return null;
  }, [userLocation, parks]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-label={tr("关闭", "Close")}
      />
      <div className="relative w-full max-w-[440px] bg-cream-100 rounded-t-3xl p-5 pb-8 animate-pop-in max-h-[75vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xl text-sage-800">{tr("开始公园访问", "Start Park Visit")}</h2>
          <button onClick={onClose} aria-label={tr("关闭", "Close")} className="p-1 text-sage-400">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-sage-400 mb-4">
          {tr(
            "选择你所在的公园。不用刻意完成任务，散步、休息、发呆都算数。",
            "Pick the park you're in. Nothing to force — strolling, resting, daydreaming all count."
          )}
        </p>

        {/* Location detection */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => requestLocation()}
            className="btn-secondary flex-1 !py-2.5 text-sm"
            disabled={locationLoading}
          >
            <Navigation className="w-4 h-4" />
            {locationLoading ? tr("定位中…", "Locating…") : tr("自动定位检测", "Auto-detect location")}
          </button>
        </div>
        {userLocation && (
          <p className={cn("text-xs mb-4", detectedParkId ? "text-sage-600" : "text-honey-500")}>
            {detectedParkId
              ? tr("📍 检测到你在公园附近，可一键开始", "📍 You're near a park — one tap to begin")
              : tr(
                  "当前位置不在公园范围内，也可以手动选择（或使用模拟定位）",
                  "You're outside park boundaries — you can still pick one manually (or use a simulated location)"
                )}
          </p>
        )}

        {/* Manual park list */}
        <div className="space-y-2">
          {parks.map((park) => (
            <button
              key={park.id}
              onClick={() => onStart(park.id)}
              className="w-full flex items-center gap-3 p-3 rounded-2xl bg-white shadow-card text-left active:scale-[0.98] transition-transform"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${park.themeColor}1a` }}
              >
                <MapPin className="w-5 h-5" style={{ color: park.themeColor }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sage-800 truncate">
                  {park.name}
                  {detectedParkId === park.id && (
                    <span className="ml-2 text-xs text-sage-500">{tr("（检测到附近）", "(detected nearby)")}</span>
                  )}
                </p>
                <p className="text-xs text-sage-400 truncate">{park.district}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-sage-300 flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tip record card (submitted daily tip task, shown in the collection strip)
// ---------------------------------------------------------------------------
function TipRecordCard({ record }: { record: TipRecord }) {
  const tr = useTr();
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (record.photoBlobId) {
      getPhotoURL(record.photoBlobId).then((u) => {
        if (active && u) setUrl(u);
      });
    }
    return () => {
      active = false;
    };
  }, [record.photoBlobId]);

  const tip = NATURE_TIPS.find((t) => t.id === record.tipId);
  const d = new Date(record.ts);
  const dateStr = `${d.getMonth() + 1}/${d.getDate()}`;

  return (
    <div className="w-24 flex-shrink-0 card !p-2">
      {record.photoBlobId ? (
        <div className="w-20 h-20 rounded-xl overflow-hidden bg-cream-200 mb-1 mx-auto">
          {url ? (
            <img src={url} alt={tr("自然发现", "Nature discovery")} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Leaf className="w-5 h-5 text-sage-300" />
            </div>
          )}
        </div>
      ) : (
        <div className="w-20 h-20 rounded-xl bg-cream-200/60 flex flex-col items-center justify-center mb-1 mx-auto">
          <span className="text-2xl">
            {record.kind === "walk" ? "🚶" : (tip?.icon ?? "🌿")}
          </span>
          {record.kind === "walk" && (
            <span className="text-[10px] text-sage-600 mt-0.5">{record.steps ?? 0} {tr("步", "steps")}</span>
          )}
        </div>
      )}
      <p className="text-[10px] text-sage-500 truncate text-center">
        {tip?.icon} {dateStr}
      </p>
      {record.note && (
        <p className="text-[10px] text-sage-400 truncate text-center" title={record.note}>
          {tr(`“${record.note}”`, `"${record.note}"`)}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Home page
// ---------------------------------------------------------------------------
export default function Home() {
  const navigate = useNavigate();
  const tr = useTr();
  const lang = useLang();
  const user = useAppStore((s) => s.user);
  const parks = useParks();
  const discoveries = useAppStore((s) => s.discoveries);
  const growthPoints = useAppStore((s) => s.growthPoints);
  const addGrowth = useAppStore((s) => s.addGrowth);

  const visits = useVisitStore((s) => s.visits);
  const active = useVisitStore((s) => s.active);
  const startVisit = useVisitStore((s) => s.startVisit);

  const researchLog = useResearchStore((s) => s.log);

  const [showSheet, setShowSheet] = useState(false);
  const [tip, setTip] = useState<NatureTip>(() => getDailyTip());
  // Tip state machine: idle → accepted (discovering) → done
  type TipPhase = "idle" | "accepted" | "done";
  const [tipPhase, setTipPhase] = useState<TipPhase>(() => {
    // Restore in-progress tip from today (lost on reload otherwise)
    try {
      const saved = JSON.parse(localStorage.getItem(TIP_PROGRESS_KEY) ?? "null");
      if (saved && saved.tipId === getDailyTip().id) return "accepted";
    } catch {
      // ignore
    }
    return "idle";
  });
  const [surprise, setSurprise] = useState<{ total: number; bonus: number; line: string } | null>(
    null
  );
  const [, setTick] = useState(0);

  // ---- Tip task interaction state ----
  const tipRecords = useTipStore((s) => s.records);
  const addTipRecord = useTipStore((s) => s.addRecord);
  const stepCounter = useStepCounter();
  const [photoBlobId, setPhotoBlobId] = useState<string | null>(null);
  const [photoURL, setPhotoURL] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  // Optional feeling note written while doing the tip task
  const [note, setNote] = useState("");
  const [showChat, setShowChat] = useState(false);
  const tipKind = tipAction(tip);

  const now = Date.now();

  // Buddy card: growth of the most recently visited park
  const buddyParkId = useMemo(() => {
    if (active) return active.parkId;
    if (visits.length === 0) return null;
    return [...visits].sort((a, b) => b.startTs - a.startTs)[0].parkId;
  }, [active, visits]);
  const buddyPark = parks.find((p) => p.id === buddyParkId);
  const buddyPoints = buddyParkId ? growthPoints?.[buddyParkId] ?? 0 : 0;
  const growth = getGrowthStage(buddyPoints);

  // Today's nature time
  const todaySeconds = useMemo(
    () =>
      visits
        .filter((v) => v.date === todayStr(now))
        .reduce((sum, v) => sum + v.durationSeconds, 0),
    [visits, now]
  );

  // Recent discoveries (latest 3)
  const recentDiscoveryIds = useMemo(
    () =>
      [...discoveries]
        .sort((a, b) => b.discoveredAt - a.discoveredAt)
        .slice(0, 3)
        .map((d) => d.id),
    [discoveries]
  );

  const handleStartVisit = (parkId: string) => {
    setShowSheet(false);
    startVisit(parkId);
    setTick((t) => t + 1);
  };

  const handleAcceptTip = () => {
    researchLog("tip_accepted", {
      tipId: tip.id,
      seasonal: tip.seasonMonths !== undefined,
      kind: tipKind,
    });
    stepCounter.reset();
    setPhotoBlobId(null);
    if (photoURL) URL.revokeObjectURL(photoURL);
    setPhotoURL(null);
    setNote("");
    try {
      localStorage.setItem(
        TIP_PROGRESS_KEY,
        JSON.stringify({ tipId: tip.id, acceptedTs: Date.now(), steps: 0 })
      );
    } catch {
      // ignore
    }
    setTipPhase("accepted");
  };

  // Restore persisted step count when returning to an in-progress walk task
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(TIP_PROGRESS_KEY) ?? "null");
      if (saved && saved.tipId === tip.id && typeof saved.steps === "number") {
        stepCounter.setSteps(saved.steps);
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist walk progress so it survives page switches
  useEffect(() => {
    if (tipPhase !== "accepted" || tipKind !== "walk") return;
    try {
      const saved = JSON.parse(localStorage.getItem(TIP_PROGRESS_KEY) ?? "{}");
      if (saved.tipId === tip.id) {
        localStorage.setItem(
          TIP_PROGRESS_KEY,
          JSON.stringify({ ...saved, steps: stepCounter.steps })
        );
      }
    } catch {
      // ignore
    }
  }, [stepCounter.steps, tipPhase, tipKind, tip.id]);

  /** Shared finish flow: surprise reward + record + research log */
  const finishTip = (
    kind: TipAction,
    extra: { steps?: number; photoBlobId?: string }
  ) => {
    const trimmedNote = note.trim();
    const bonus = Math.random() < 0.4 ? 1 + Math.floor(Math.random() * 2) : 0;
    const total = 3 + bonus;
    const parkId = active?.parkId ?? buddyParkId ?? parks[0]?.id;
    if (parkId) {
      addGrowth(parkId, total);
    }
    const cheers = lang === "en" ? BUDDY_CHEERS_EN : BUDDY_CHEERS;
    const line = cheers[Math.floor(Math.random() * cheers.length)];
    addTipRecord({
      tipId: tip.id,
      kind,
      ts: Date.now(),
      ...extra,
      note: trimmedNote || undefined,
    });
    researchLog("tip_completed", {
      tipId: tip.id,
      kind,
      bonus,
      total,
      steps: extra.steps,
      hasPhoto: !!extra.photoBlobId,
    });
    try {
      localStorage.removeItem(TIP_PROGRESS_KEY);
    } catch {
      // ignore
    }
    stepCounter.stop();
    setTipPhase("done");
    setSurprise({ total, bonus, line });
  };

  const handleCompleteTip = () =>
    finishTip("notice", { photoBlobId: photoBlobId ?? undefined });
  const handleSubmitWalk = () =>
    finishTip("walk", {
      steps: stepCounter.steps,
      photoBlobId: photoBlobId ?? undefined,
    });
  const handleSubmitPhoto = () => {
    if (photoBlobId) finishTip("photo", { photoBlobId });
  };

  const handlePhotoPick = async (file: File) => {
    try {
      const blobId = await savePhoto(file);
      setPhotoBlobId(blobId);
      setPhotoURL(URL.createObjectURL(file));
    } catch {
      // ignore storage failure
    }
  };

  const handleSkipTip = () => {
    researchLog("tip_skipped", { tipId: tip.id });
    try {
      localStorage.removeItem(TIP_PROGRESS_KEY);
    } catch {
      // ignore
    }
    stepCounter.stop();
    setTipPhase("done");
  };

  /** Swap the current task for a different one (mid-task), resetting progress */
  const handleSwitchTip = () => {
    researchLog("tip_skipped", { tipId: tip.id, switched: true });
    try {
      localStorage.removeItem(TIP_PROGRESS_KEY);
    } catch {
      // ignore
    }
    stepCounter.stop();
    setNote("");
    setPhotoBlobId(null);
    if (photoURL) URL.revokeObjectURL(photoURL);
    setPhotoURL(null);
    setTip(getRandomTip(tip.id));
    setTipPhase("idle");
  };

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 6) return tr("夜深了", "It's late at night");
    if (h < 12) return tr("早上好", "Good morning");
    if (h < 18) return tr("下午好", "Good afternoon");
    return tr("晚上好", "Good evening");
  })();

  return (
    <div className="animate-fade-in px-4 pt-4 space-y-4">
      {/* Header */}
      <header>
        <p className="text-sm text-sage-500">
          {greeting}{tr("，", ", ")}{user.nickname || tr("朋友", "friend")} 👋
        </p>
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-display text-3xl text-sage-800 mt-0.5">
            {tr("今天也去自然里坐坐吧", "Let's sit in nature again today")}
          </h1>
          <LangToggle className="mt-1.5 flex-shrink-0" />
        </div>
        <p className="text-xs text-sage-400 mt-1 italic">
          You don't have to look for nature to discover it.
        </p>
      </header>

      {/* ParkBuddy card */}
      <button
        onClick={() => navigate("/garden")}
        className="card w-full text-left active:scale-[0.99] transition-transform"
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-sage-50 flex items-center justify-center text-3xl flex-shrink-0 animate-breathe">
            {growth.stage.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-medium text-sage-800">
                {tr("你的 ParkBuddy", "Your ParkBuddy")} · {tr(growth.stage.name, STAGE_NAME_EN[growth.stage.name] ?? growth.stage.name)}
              </p>
            </div>
            <p className="text-xs text-sage-400 mt-0.5 truncate">
              {buddyPark
                ? tr(`来自 ${buddyPark.name}`, `From ${buddyPark.name}`)
                : tr("去公园开始你们的第一次相遇", "Visit a park to start your first meeting")}
              {active && ` · ${tr("正在陪伴中", "keeping you company now")}`}
            </p>
            <div className="mt-2">
              <div className="h-2 rounded-full bg-sage-50 overflow-hidden">
                <div
                  className="h-full rounded-full bg-sage-400 transition-all duration-500"
                  style={{ width: `${Math.max(4, growth.progressPct)}%` }}
                />
              </div>
              <p className="text-[10px] text-sage-400 mt-1">
                {growth.next
                  ? tr(
                      `再积累 ${growth.pointsToNext} 点成长 → ${growth.next.name} ${growth.next.icon}`,
                      `Collect ${growth.pointsToNext} more points → ${tr(growth.next.name, STAGE_NAME_EN[growth.next.name] ?? growth.next.name)} ${growth.next.icon}`
                    )
                  : tr(
                      "已到最终阶段，谢谢你带它走过这么多自然",
                      "It has reached its final stage — thank you for walking through so much nature together"
                    )}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-sage-300 flex-shrink-0" />
        </div>
      </button>

      {/* Start visit / active visit card */}
      {active ? (
        <div className="card bg-sage-700 text-white !bg-sage-700">
          <div className="flex items-center gap-3">
            <Footprints className="w-6 h-6 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">
                {tr(
                  `正在 ${parks.find((p) => p.id === active.parkId)?.name ?? "公园"} 记录访问`,
                  `Recording your visit at ${parks.find((p) => p.id === active.parkId)?.name ?? "a park"}`
                )}
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                {tr(
                  "底部的绿色状态栏可以暂停或结束 · 自由散步，不用看手机",
                  "Use the green bar below to pause or end · walk freely, no need to watch your phone"
                )}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowSheet(true)}
          className="btn-primary w-full !py-4 text-base"
        >
          <MapPin className="w-5 h-5" />
          {tr("开始公园访问", "Start Park Visit")}
        </button>
      )}

      {/* Today's nature experience */}
      <section className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-lg text-sage-700">{tr("今日自然体验", "Today in Nature")}</h2>
          <span className="text-xs text-sage-400">
            <Timer className="w-3 h-3 inline mr-0.5" />
            {active
              ? formatDuration(
                  Math.round(liveVisitMs(active, now) / 1000) + todaySeconds
                )
              : formatDuration(todaySeconds)}
          </span>
        </div>

        {/* Optional serendipitous tip (surprise task flow) */}
        {tipPhase === "idle" && (
          <div className="rounded-2xl bg-cream-200/60 p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">{tip.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-sage-400 mb-1">{tr("今天的自然小发现（可选）", "Today's little nature discovery (optional)")}</p>
                <p className="text-sm text-sage-700">{tipText(tip, lang)}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleAcceptTip}
                className="btn-primary !py-2 text-xs flex-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {tr("好的，去看看", "Sure, let's take a look")}
              </button>
              <button
                onClick={() => {
                  const next = getRandomTip(tip.id);
                  setTip(next);
                  researchLog("tip_shown", { tipId: next.id });
                }}
                className="btn-ghost !py-2 text-xs"
              >
                <RefreshCcw className="w-3.5 h-3.5" />
                {tr("换一个", "Another one")}
              </button>
              <button
                onClick={handleSkipTip}
                className="btn-ghost !py-2 text-xs text-sage-400"
                aria-label={tr("跳过提示", "Skip tip")}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {tipPhase === "accepted" && (
          <div className="rounded-2xl bg-honey-200/50 border border-honey-300/60 p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0 animate-breathe">{tip.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-honey-500 mb-1">
                  {tipKind === "walk" && tr("散步任务 · 完成后有小小惊喜 🎁", "Walk task · a little surprise when you finish 🎁")}
                  {tipKind === "photo" && tr("拍照任务 · 完成后有小小惊喜 🎁", "Photo task · a little surprise when you finish 🎁")}
                  {tipKind === "notice" && tr("发现中 · 完成后有小小惊喜 🎁", "Noticing · a little surprise when you finish 🎁")}
                </p>
                <p className="text-sm text-sage-700">{tipText(tip, lang)}</p>
              </div>
            </div>

            {/* Walk task: real step counting */}
            {tipKind === "walk" && (
              <div className="text-center mt-3">
                <p className="font-display text-4xl text-sage-800">
                  {stepCounter.steps}
                  <span className="text-sm text-sage-400 font-sans">
                    {" "}/ {tip.targetSteps ?? 200} {tr("步", "steps")}
                  </span>
                </p>
                <div className="h-2 rounded-full bg-white/60 overflow-hidden mt-2 max-w-[220px] mx-auto">
                  <div
                    className="h-full rounded-full bg-honey-400 transition-all"
                    style={{
                      width: `${Math.min(100, (stepCounter.steps / (tip.targetSteps ?? 200)) * 100)}%`,
                    }}
                  />
                </div>
                {stepCounter.counting ? (
                  <p className="text-[11px] text-sage-500 mt-2 flex items-center justify-center gap-1">
                    <Footprints className="w-3.5 h-3.5" />
                    {tr("正在记录步数…把手机带在身上，自由去散步", "Counting your steps… keep your phone with you and wander freely")}
                  </p>
                ) : (
                  <button
                    onClick={() => stepCounter.start()}
                    className="btn-primary !py-2 text-xs w-full mt-3"
                  >
                    <Footprints className="w-3.5 h-3.5" />
                    {stepCounter.motionAvailable === false ? tr("再试一次计步", "Try counting again") : tr("开始记录步数", "Start counting steps")}
                  </button>
                )}
                {stepCounter.motionAvailable === false && (
                  <p className="text-[10px] text-honey-500 mt-2">
                    {tr(
                      "当前设备不支持自动计步，可以直接标记完成",
                      "Automatic step counting isn't supported here — you can simply mark it done"
                    )}
                  </p>
                )}
              </div>
            )}

            {/* Feeling note — optional, saved with the record */}
            <div className="mt-3">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={tr("写一两句此刻的感受…（可选）", "Write a line or two about this moment… (optional)")}
                rows={2}
                maxLength={120}
                className="w-full rounded-xl border border-honey-300/60 bg-white/70 px-3 py-2 text-xs text-sage-700 placeholder:text-sage-300 focus:outline-none focus:border-honey-400 resize-none"
              />
              {note.length > 0 && (
                <p className="text-[10px] text-sage-300 text-right mt-0.5">
                  {note.length}/120
                </p>
              )}
            </div>

            {/* Photo capture — required for photo tasks, optional for all others */}
            <div className="mt-3">
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handlePhotoPick(file);
                  e.target.value = "";
                }}
              />
              {photoURL && (
                <img
                  src={photoURL}
                  alt={tr("自然发现", "Nature discovery")}
                  className="w-28 h-28 rounded-2xl object-cover mx-auto mt-1 shadow-card"
                />
              )}
              <button
                onClick={() => photoInputRef.current?.click()}
                className="btn-secondary !py-2 text-xs w-full mt-3"
              >
                <Camera className="w-3.5 h-3.5" />
                {photoURL
                  ? tr("重拍一张", "Retake a photo")
                  : tipKind === "photo"
                    ? tr("拍一张照片", "Take a photo")
                    : tr("📷 拍张照片收进收藏（可选）", "📷 Snap a photo to keep (optional)")}
              </button>
              {tipKind !== "photo" && !photoURL && (
                <p className="text-[10px] text-sage-400 text-center mt-1.5">
                  {tr(
                    "想留住这一刻就拍一张，不想拍直接提交也可以",
                    "Snap one to keep the moment, or submit without a photo — both are fine"
                  )}
                </p>
              )}
            </div>

            {/* Submit / fallback buttons */}
            {tipKind === "walk" ? (
              stepCounter.motionAvailable === false ? (
                <button
                  onClick={handleCompleteTip}
                  className="btn-primary !py-2.5 text-xs w-full mt-3"
                >
                  <Gift className="w-3.5 h-3.5" />
                  {tr("标记完成，领取惊喜", "Mark done & claim a surprise")}
                </button>
              ) : (
                <button
                  onClick={handleSubmitWalk}
                  disabled={stepCounter.steps < (tip.targetSteps ?? 200)}
                  className="btn-primary !py-2.5 text-xs w-full mt-3 disabled:opacity-50"
                >
                  <Gift className="w-3.5 h-3.5" />
                  {tr("提交步数，领取惊喜", "Submit steps & claim a surprise")}
                </button>
              )
            ) : tipKind === "photo" ? (
              <button
                onClick={handleSubmitPhoto}
                disabled={!photoBlobId}
                className="btn-primary !py-2.5 text-xs w-full mt-3 disabled:opacity-50"
              >
                <Gift className="w-3.5 h-3.5" />
                {tr("提交照片，领取惊喜", "Submit photo & claim a surprise")}
              </button>
            ) : (
              <button
                onClick={handleCompleteTip}
                className="btn-primary !py-2.5 text-xs w-full mt-3"
              >
                <Gift className="w-3.5 h-3.5" />
                {tr("我发现了！领取惊喜", "I spotted it! Claim a surprise")}
              </button>
            )}
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleSwitchTip}
                className="btn-secondary !py-1.5 text-[11px] flex-1"
              >
                <RefreshCcw className="w-3 h-3" />
                {tr("换一题", "Swap task")}
              </button>
              <button
                onClick={handleSkipTip}
                className="btn-ghost !py-1.5 text-[11px] text-sage-400"
              >
                {tr("先跳过", "Skip for now")}
              </button>
            </div>
          </div>
        )}

        {tipPhase === "done" && (
          <p className="text-xs text-sage-400 text-center py-2">
            {tr(
              "🌿 今天的小发现已收进收藏，慢慢散步就好",
              "🌿 Today's little discovery is saved to your collection — just keep strolling"
            )}
          </p>
        )}
      </section>

      {/* Chat with ParkBuddy */}
      <button
        onClick={() => setShowChat(true)}
        className="w-full flex items-center gap-3 card !p-4 text-left active:scale-[0.98] transition-transform"
      >
        <span className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center text-lg flex-shrink-0 animate-breathe">
          🌿
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-sage-800">{tr("和自然伙伴聊聊", "Chat with your nature buddy")}</p>
          <p className="text-xs text-sage-400">{tr("有问题随时问，或者单纯想找人说说也行", "Ask anything anytime, or just talk when you feel like it")}</p>
        </div>
        <MessageCircle className="w-4 h-4 text-sage-400 flex-shrink-0" />
      </button>

      {showChat && <BuddyChat onClose={() => setShowChat(false)} />}

      {/* Tip collection strip */}
      {tipRecords.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-serif text-lg text-sage-700">{tr("自然小收藏", "Little Nature Finds")}</h2>
            <button
              onClick={() => navigate("/collection")}
              className="text-xs text-sage-400 flex items-center"
            >
              {tr("全部收藏", "View all")}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {[...tipRecords]
              .sort((a, b) => b.ts - a.ts)
              .slice(0, 6)
              .map((r) => (
                <TipRecordCard key={r.id} record={r} />
              ))}
          </div>
        </section>
      )}

      {/* Surprise reward modal */}
      {surprise && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setSurprise(null)}
          />
          <div className="relative w-full max-w-[340px] bg-cream-100 rounded-3xl p-6 text-center shadow-soft animate-pop-in">
            <div className="text-5xl mb-2 animate-breathe">{tip.icon}</div>
            <p className="text-xs text-honey-500 font-medium mb-1">{tr("✨ 小惊喜 ✨", "✨ A little surprise ✨")}</p>
            <h3 className="font-display text-2xl text-sage-800">
              +{surprise.total} {tr("成长点", "growth points")}
            </h3>
            {surprise.bonus > 0 && (
              <p className="text-xs text-honey-500 mt-1">
                {tr(`包含惊喜加成 +${surprise.bonus} 🎉`, `Includes a bonus +${surprise.bonus} 🎉`)}
              </p>
            )}
            <p className="text-sm text-sage-600 mt-3 leading-relaxed">
              {surprise.line}
            </p>
            <p className="text-[11px] text-sage-400 mt-2">
              {tr(
                `已计入 ${parks.find((p) => p.id === (active?.parkId ?? buddyParkId))?.name ?? "你的公园"} 的 ParkBuddy`,
                `Added to the ParkBuddy at ${parks.find((p) => p.id === (active?.parkId ?? buddyParkId))?.name ?? "your park"}`
              )}
            </p>
            <button
              onClick={() => setSurprise(null)}
              className="btn-primary w-full !py-2.5 text-sm mt-4"
            >
              {tr("继续散步", "Keep strolling")}
            </button>
          </div>
        </div>
      )}

      {/* Recent discoveries */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-serif text-lg text-sage-700">{tr("最近的探索", "Recent Explorations")}</h2>
          <button
            onClick={() => navigate("/journal")}
            className="text-xs text-sage-400 flex items-center"
          >
            {tr("全部日记", "All journal")}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        {recentDiscoveryIds.length > 0 ? (
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {recentDiscoveryIds.map((id) => (
              <RecentDiscovery key={id} discoveryId={id} />
            ))}
          </div>
        ) : (
          <button
            onClick={() => navigate("/explore")}
            className="card w-full text-left active:scale-[0.99] transition-transform"
          >
            <p className="text-sm text-sage-600">{tr("还没有探索记录", "No explorations yet")}</p>
            <p className="text-xs text-sage-400 mt-0.5">
              {tr(
                "散步时随手拍一张植物照片，就会出现在这里（完全可选）",
                "Snap a plant photo on a stroll and it'll appear here (totally optional)"
              )}
            </p>
          </button>
        )}
      </section>

      {/* Park selection sheet */}
      {showSheet && (
        <ParkSelectSheet
          onClose={() => setShowSheet(false)}
          onStart={handleStartVisit}
        />
      )}
    </div>
  );
}
