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
import { getDailyTip, getRandomTip, tipAction, NATURE_TIPS, type NatureTip, type TipAction } from "@/lib/natureTips";
import { formatDuration, todayStr } from "@/lib/visitUtils";
import { locationService } from "@/services/serviceFactory";
import { cn } from "@/lib/utils";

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

// ---------------------------------------------------------------------------
// Recent discovery card (small thumbnail)
// ---------------------------------------------------------------------------
function RecentDiscovery({ discoveryId }: { discoveryId: string }) {
  const discovery = useAppStore(
    (s) => s.discoveries.find((d) => d.id === discoveryId)
  );
  const parks = useAppStore((s) => s.parks);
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
  const parks = useAppStore((s) => s.parks);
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
        aria-label="关闭"
      />
      <div className="relative w-full max-w-[440px] bg-cream-100 rounded-t-3xl p-5 pb-8 animate-pop-in max-h-[75vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xl text-sage-800">开始公园访问</h2>
          <button onClick={onClose} aria-label="关闭" className="p-1 text-sage-400">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-sage-400 mb-4">
          选择你所在的公园。不用刻意完成任务，散步、休息、发呆都算数。
        </p>

        {/* Location detection */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => requestLocation()}
            className="btn-secondary flex-1 !py-2.5 text-sm"
            disabled={locationLoading}
          >
            <Navigation className="w-4 h-4" />
            {locationLoading ? "定位中…" : "自动定位检测"}
          </button>
        </div>
        {userLocation && (
          <p className={cn("text-xs mb-4", detectedParkId ? "text-sage-600" : "text-honey-500")}>
            {detectedParkId
              ? "📍 检测到你在公园附近，可一键开始"
              : "当前位置不在公园范围内，也可以手动选择（或使用模拟定位）"}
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
                    <span className="ml-2 text-xs text-sage-500">（检测到附近）</span>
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
            <img src={url} alt="自然发现" className="w-full h-full object-cover" />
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
            <span className="text-[10px] text-sage-600 mt-0.5">{record.steps ?? 0} 步</span>
          )}
        </div>
      )}
      <p className="text-[10px] text-sage-500 truncate text-center">
        {tip?.icon} {dateStr}
      </p>
      {record.note && (
        <p className="text-[10px] text-sage-400 truncate text-center" title={record.note}>
          “{record.note}”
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
  const user = useAppStore((s) => s.user);
  const parks = useAppStore((s) => s.parks);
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
    const line =
      BUDDY_CHEERS[Math.floor(Math.random() * BUDDY_CHEERS.length)];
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
    if (h < 6) return "夜深了";
    if (h < 12) return "早上好";
    if (h < 18) return "下午好";
    return "晚上好";
  })();

  return (
    <div className="animate-fade-in px-4 pt-4 space-y-4">
      {/* Header */}
      <header>
        <p className="text-sm text-sage-500">
          {greeting}，{user.nickname || "朋友"} 👋
        </p>
        <h1 className="font-display text-3xl text-sage-800 mt-0.5">
          今天也去自然里坐坐吧
        </h1>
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
                你的 ParkBuddy · {growth.stage.name}
              </p>
            </div>
            <p className="text-xs text-sage-400 mt-0.5 truncate">
              {buddyPark ? `来自 ${buddyPark.name}` : "去公园开始你们的第一次相遇"}
              {active && ` · 正在陪伴中`}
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
                  ? `再积累 ${growth.pointsToNext} 点成长 → ${growth.next.name} ${growth.next.icon}`
                  : "已到最终阶段，谢谢你带它走过这么多自然"}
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
                正在 {parks.find((p) => p.id === active.parkId)?.name ?? "公园"} 记录访问
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                底部的绿色状态栏可以暂停或结束 · 自由散步，不用看手机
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
          开始公园访问
        </button>
      )}

      {/* Today's nature experience */}
      <section className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-lg text-sage-700">今日自然体验</h2>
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
                <p className="text-xs text-sage-400 mb-1">今天的自然小发现（可选）</p>
                <p className="text-sm text-sage-700">{tip.text}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleAcceptTip}
                className="btn-primary !py-2 text-xs flex-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                好的，去看看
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
                换一个
              </button>
              <button
                onClick={handleSkipTip}
                className="btn-ghost !py-2 text-xs text-sage-400"
                aria-label="跳过提示"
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
                  {tipKind === "walk" && "散步任务 · 完成后有小小惊喜 🎁"}
                  {tipKind === "photo" && "拍照任务 · 完成后有小小惊喜 🎁"}
                  {tipKind === "notice" && "发现中 · 完成后有小小惊喜 🎁"}
                </p>
                <p className="text-sm text-sage-700">{tip.text}</p>
              </div>
            </div>

            {/* Walk task: real step counting */}
            {tipKind === "walk" && (
              <div className="text-center mt-3">
                <p className="font-display text-4xl text-sage-800">
                  {stepCounter.steps}
                  <span className="text-sm text-sage-400 font-sans">
                    {" "}/ {tip.targetSteps ?? 200} 步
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
                    正在记录步数…把手机带在身上，自由去散步
                  </p>
                ) : (
                  <button
                    onClick={() => stepCounter.start()}
                    className="btn-primary !py-2 text-xs w-full mt-3"
                  >
                    <Footprints className="w-3.5 h-3.5" />
                    {stepCounter.motionAvailable === false ? "再试一次计步" : "开始记录步数"}
                  </button>
                )}
                {stepCounter.motionAvailable === false && (
                  <p className="text-[10px] text-honey-500 mt-2">
                    当前设备不支持自动计步，可以直接标记完成
                  </p>
                )}
              </div>
            )}

            {/* Feeling note — optional, saved with the record */}
            <div className="mt-3">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="写一两句此刻的感受…（可选）"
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
                  alt="自然发现"
                  className="w-28 h-28 rounded-2xl object-cover mx-auto mt-1 shadow-card"
                />
              )}
              <button
                onClick={() => photoInputRef.current?.click()}
                className="btn-secondary !py-2 text-xs w-full mt-3"
              >
                <Camera className="w-3.5 h-3.5" />
                {photoURL
                  ? "重拍一张"
                  : tipKind === "photo"
                    ? "拍一张照片"
                    : "📷 拍张照片收进收藏（可选）"}
              </button>
              {tipKind !== "photo" && !photoURL && (
                <p className="text-[10px] text-sage-400 text-center mt-1.5">
                  想留住这一刻就拍一张，不想拍直接提交也可以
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
                  标记完成，领取惊喜
                </button>
              ) : (
                <button
                  onClick={handleSubmitWalk}
                  disabled={stepCounter.steps < (tip.targetSteps ?? 200)}
                  className="btn-primary !py-2.5 text-xs w-full mt-3 disabled:opacity-50"
                >
                  <Gift className="w-3.5 h-3.5" />
                  提交步数，领取惊喜
                </button>
              )
            ) : tipKind === "photo" ? (
              <button
                onClick={handleSubmitPhoto}
                disabled={!photoBlobId}
                className="btn-primary !py-2.5 text-xs w-full mt-3 disabled:opacity-50"
              >
                <Gift className="w-3.5 h-3.5" />
                提交照片，领取惊喜
              </button>
            ) : (
              <button
                onClick={handleCompleteTip}
                className="btn-primary !py-2.5 text-xs w-full mt-3"
              >
                <Gift className="w-3.5 h-3.5" />
                我发现了！领取惊喜
              </button>
            )}
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleSwitchTip}
                className="btn-secondary !py-1.5 text-[11px] flex-1"
              >
                <RefreshCcw className="w-3 h-3" />
                换一题
              </button>
              <button
                onClick={handleSkipTip}
                className="btn-ghost !py-1.5 text-[11px] text-sage-400"
              >
                先跳过
              </button>
            </div>
          </div>
        )}

        {tipPhase === "done" && (
          <p className="text-xs text-sage-400 text-center py-2">
            🌿 今天的小发现已收进收藏，慢慢散步就好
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
          <p className="text-sm font-medium text-sage-800">和自然伙伴聊聊</p>
          <p className="text-xs text-sage-400">有问题随时问，或者单纯想找人说说也行</p>
        </div>
        <MessageCircle className="w-4 h-4 text-sage-400 flex-shrink-0" />
      </button>

      {showChat && <BuddyChat onClose={() => setShowChat(false)} />}

      {/* Tip collection strip */}
      {tipRecords.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-serif text-lg text-sage-700">自然小收藏</h2>
            <button
              onClick={() => navigate("/collection")}
              className="text-xs text-sage-400 flex items-center"
            >
              全部收藏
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
            <p className="text-xs text-honey-500 font-medium mb-1">✨ 小惊喜 ✨</p>
            <h3 className="font-display text-2xl text-sage-800">
              +{surprise.total} 成长点
            </h3>
            {surprise.bonus > 0 && (
              <p className="text-xs text-honey-500 mt-1">
                包含惊喜加成 +{surprise.bonus} 🎉
              </p>
            )}
            <p className="text-sm text-sage-600 mt-3 leading-relaxed">
              {surprise.line}
            </p>
            <p className="text-[11px] text-sage-400 mt-2">
              已计入 {parks.find((p) => p.id === (active?.parkId ?? buddyParkId))?.name ?? "你的公园"} 的 ParkBuddy
            </p>
            <button
              onClick={() => setSurprise(null)}
              className="btn-primary w-full !py-2.5 text-sm mt-4"
            >
              继续散步
            </button>
          </div>
        </div>
      )}

      {/* Recent discoveries */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-serif text-lg text-sage-700">最近的探索</h2>
          <button
            onClick={() => navigate("/journal")}
            className="text-xs text-sage-400 flex items-center"
          >
            全部日记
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
            <p className="text-sm text-sage-600">还没有探索记录</p>
            <p className="text-xs text-sage-400 mt-0.5">
              散步时随手拍一张植物照片，就会出现在这里（完全可选）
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
