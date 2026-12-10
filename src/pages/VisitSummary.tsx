// Visit summary — shown after ending a visit: park, date, duration, plants
// discovered, rewards, ParkBuddy growth feedback, mood & photo add-on,
// optional 5-question feedback survey.
// Route: /visit-summary/:sessionId
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  Footprints,
  Clock,
  Sparkles,
  Camera,
  ChevronLeft,
  PartyPopper,
  Gift,
  MessageCircleHeart,
  X,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore } from "@/store/useVisitStore";
import { useTr, useParks } from "@/i18n";
import { useResearchStore } from "@/store/useResearchStore";
import { getPhotoURL, savePhoto } from "@/services/photoStorage";
import { getGrowthStage } from "@/lib/buddyGrowth";
import { formatDateCN, formatDuration } from "@/lib/visitUtils";
import DemoBadge from "@/components/DemoBadge";
import type { MoodType } from "@/models/types";
import { cn } from "@/lib/utils";

const MOODS: { value: MoodType; emoji: string; label: [string, string] }[] = [
  { value: "relaxed", emoji: "😌", label: ["放松", "Relaxed"] },
  { value: "happy", emoji: "😊", label: ["开心", "Happy"] },
  { value: "curious", emoji: "🤔", label: ["好奇", "Curious"] },
  { value: "tired", emoji: "😴", label: ["疲惫", "Tired"] },
  { value: "refreshed", emoji: "🌿", label: ["焕然一新", "Refreshed"] },
];

const END_REASON_LABEL: Record<string, string> = {
  manual: "手动结束",
  geofence: "离开公园",
  stale: "自动结束",
  midnight: "跨天分段",
};

const END_REASON_LABEL_EN: Record<string, string> = {
  manual: "Ended manually",
  geofence: "Left the park",
  stale: "Ended automatically",
  midnight: "Split across midnight",
};

const SURVEY_QUESTIONS: [string, string][] = [
  ["你是否喜欢本次公园体验？", "Did you enjoy this park experience?"],
  [
    "App 是否影响了你原本的休闲活动？（1=完全没影响 5=影响很大）",
    "Did the app affect your usual leisure time? (1 = not at all, 5 = very much)",
  ],
  ["你是否注意到了平时不会注意的自然事物？", "Did you notice natural things you'd usually overlook?"],
  [
    "你最喜欢哪个功能？（1=访问记录 2=植物探索 3=ParkBuddy 4=自然提示 5=日记回顾）",
    "Which feature did you like most? (1 = visit records, 2 = plant exploration, 3 = ParkBuddy, 4 = nature tips, 5 = journal)",
  ],
  ["你是否愿意再次使用 ParkBuddies？", "Would you like to use ParkBuddies again?"],
];

/** Photo thumbnail with lifecycle-managed ObjectURL */
function SummaryPhoto({ blobId }: { blobId: string }) {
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
  useEffect(() => {
    if (!url) return;
    return () => URL.revokeObjectURL(url);
  }, [url]);
  return (
    <div className="w-20 h-20 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0">
      {url ? (
        <img src={url} alt={tr("访问照片", "Visit photo")} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <Camera className="w-5 h-5 text-sage-300" />
        </div>
      )}
    </div>
  );
}

export default function VisitSummary() {
  const { sessionId = "" } = useParams();
  const navigate = useNavigate();
  const tr = useTr();
  const parks = useParks();
  const gardenItems = useAppStore((s) => s.gardenItems);
  const discoveries = useAppStore((s) => s.discoveries);
  const growthPoints = useAppStore((s) => s.growthPoints);
  const visits = useVisitStore((s) => s.visits);
  const addSessionMood = useVisitStore((s) => s.addSessionMood);
  const addSessionPhoto = useVisitStore((s) => s.addSessionPhoto);
  const submitSurvey = useResearchStore((s) => s.submitSurvey);
  const log = useResearchStore((s) => s.log);

  const session = visits.find((v) => v.id === sessionId);

  const [photoURLs, setPhotoURLs] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showSurvey, setShowSurvey] = useState(false);
  const [answers, setAnswers] = useState<number[]>([0, 0, 0, 0, 0]);
  const [surveyDone, setSurveyDone] = useState(false);

  // Research log on view
  useEffect(() => {
    if (session) {
      log("summary_viewed", { parkId: session.parkId, sessionId: session.id });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  // Load existing photo URLs
  useEffect(() => {
    if (!session?.photoBlobIds?.length) return;
    let active = true;
    Promise.all(session.photoBlobIds.map((id) => getPhotoURL(id))).then((urls) => {
      if (active) setPhotoURLs(urls.filter((u): u is string => u !== null));
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, session?.photoBlobIds?.length]);

  const park = parks.find((p) => p.id === session?.parkId);

  // Plants discovered during this visit window
  const sessionDiscoveries = useMemo(() => {
    if (!session) return [];
    return discoveries.filter(
      (d) =>
        d.parkId === session.parkId &&
        d.discoveredAt >= session.startTs &&
        d.discoveredAt <= session.endTs
    );
  }, [discoveries, session]);

  // Rewards unlocked during this visit window
  const sessionRewards = useMemo(() => {
    if (!session) return [];
    return gardenItems
      .filter(
        (g) =>
          g.parkId === session.parkId &&
          g.unlockedAt >= session.startTs &&
          g.unlockedAt <= session.endTs
      )
      .map((g) => {
        if (g.sourceType === "buddy")
          return { kind: "buddy" as const, name: tr("ParkBuddy 伙伴", "ParkBuddy companion") };
        const plant = parks
          .find((p) => p.id === g.parkId)
          ?.plants.find((p) => p.id === g.sourceId);
        return { kind: "plant" as const, name: plant?.name ?? tr("植物礼物", "A plant gift") };
      });
  }, [gardenItems, parks, session]);

  const growth = getGrowthStage(session?.parkId ? growthPoints?.[session.parkId] ?? 0 : 0);

  const handleAddPhoto = async (file: File) => {
    if (!session) return;
    try {
      const blobId = await savePhoto(file);
      addSessionPhoto(session.id, blobId);
    } catch (e) {
      console.error("Failed to save photo:", e);
    }
  };

  const handleSubmitSurvey = () => {
    submitSurvey({
      q1: answers[0],
      q2: answers[1],
      q3: answers[2],
      q4: answers[3],
      q5: answers[4],
    });
    log("survey_submitted", {});
    setSurveyDone(true);
    setShowSurvey(false);
  };

  if (!session) {
    return (
      <div className="animate-fade-in px-4 pt-4 flex flex-col items-center gap-4">
        <p className="text-center text-sage-500 py-12">{tr("访问记录不存在或太短未保存", "This visit record doesn't exist or was too short to save")}</p>
        <Link to="/home" className="btn-secondary">
          {tr("回到首页", "Back to Home")}
        </Link>
      </div>
    );
  }

  const timeLabel = `${String(new Date(session.startTs).getHours()).padStart(2, "0")}:${String(
    new Date(session.startTs).getMinutes()
  ).padStart(2, "0")}`;

  const moodInfo = MOODS.find((m) => m.value === session.mood);

  return (
    <div className="animate-fade-in px-4 pt-4 pb-8">
      {/* Header */}
      <header className="flex items-center gap-2 mb-4">
        <button
          onClick={() => navigate("/home")}
          className="flex items-center gap-0.5 text-sage-600 text-sm"
        >
          <ChevronLeft className="w-5 h-5" />
          {tr("首页", "Home")}
        </button>
        <span className="text-sm text-sage-300">·</span>
        <span className="text-sm text-sage-500">{tr("访问总结", "Visit Summary")}</span>
      </header>

      {/* Hero */}
      <div className="card text-center mb-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-sage-50 flex items-center justify-center mb-3 animate-pop-in">
          <PartyPopper className="w-8 h-8 text-sage-500" />
        </div>
        <h1 className="font-display text-2xl text-sage-800">
          {tr("这次访问真不错 🌿", "What a lovely visit 🌿")}
        </h1>
        <p className="text-sm text-sage-500 mt-1 flex items-center justify-center gap-1.5">
          <span className="font-medium">{park?.name ?? tr("公园", "the park")}</span>
          {session.isDemo && <DemoBadge />}
        </p>
        <p className="text-xs text-sage-400 mt-0.5">
          {formatDateCN(session.date)} · {tr(`${timeLabel} 出发`, `started at ${timeLabel}`)}
        </p>
        <div className="flex items-center justify-center gap-2 mt-4">
          <Clock className="w-5 h-5 text-sage-400" />
          <span className="font-display text-3xl text-sage-800">
            {formatDuration(session.durationSeconds)}
          </span>
        </div>
        <p className="text-[11px] text-sage-300 mt-1">
          {session.manual ? tr("手动开始的访问", "Started manually") : tr("定位自动记录", "Tracked automatically")} ·{" "}
          {tr(
            END_REASON_LABEL[session.endReason ?? "manual"],
            END_REASON_LABEL_EN[session.endReason ?? "manual"]
          )}
        </p>
      </div>

      {/* Discovered plants */}
      <section className="card mb-3">
        <h2 className="text-sm font-medium text-sage-700 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-honey-400" />
          {tr(`本次发现的植物（${sessionDiscoveries.length}）`, `Plants discovered this visit (${sessionDiscoveries.length})`)}
        </h2>
        {sessionDiscoveries.length === 0 ? (
          <p className="text-xs text-sage-400">
            {session.discoveredCount
              ? tr(`本次共发现 ${session.discoveredCount} 种植物`, `You discovered ${session.discoveredCount} plants this visit`)
              : tr("没有也没关系，散步和休息本身就是很好的自然体验", "That's perfectly fine — a gentle walk and a good rest are wonderful nature experiences too")}
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {sessionDiscoveries.map((d) => {
              const plant = parks
                .find((p) => p.id === d.parkId)
                ?.plants.find((p) => p.id === d.plantId);
              return (
                <button
                  key={d.id}
                  onClick={() => navigate(`/park/${d.parkId}/discovered/${d.plantId}`)}
                  className="chip chip-default text-xs"
                >
                  {plant?.name ?? tr("植物", "a plant")}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Rewards */}
      <section className="card mb-3">
        <h2 className="text-sm font-medium text-sage-700 mb-2 flex items-center gap-1.5">
          <Gift className="w-4 h-4 text-honey-400" />
          {tr(`获得的奖励（${sessionRewards.length}）`, `Rewards unlocked (${sessionRewards.length})`)}
        </h2>
        {sessionRewards.length === 0 ? (
          <p className="text-xs text-sage-400">{tr("下次访问会有新的自然礼物等着你", "A new gift from nature will be waiting on your next visit")}</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {sessionRewards.map((r, i) => (
              <span key={i} className="chip chip-default text-xs">
                {r.kind === "buddy" ? "🤝" : "🎁"} {r.name}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* ParkBuddy growth feedback */}
      <section className="card mb-3">
        <h2 className="text-sm font-medium text-sage-700 mb-3">{tr("ParkBuddy 的成长反馈", "ParkBuddy growth feedback")}</h2>
        <div className="flex items-center gap-3">
          <span className="text-3xl flex-shrink-0">{growth.stage.icon}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-sage-800">
              {(session.growthGained ?? 0) > 0 ? (
                <>
                  {tr("本次获得", "You gained")}{" "}
                  <span className="font-medium text-sage-600">+{session.growthGained}</span>{" "}
                  {tr("成长", "growth")}
                </>
              ) : (
                tr("本次成长点不多，但陪伴依然温暖", "Not many growth points this time, but the companionship is still warm")
              )}
            </p>
            <p className="text-xs text-sage-400 mt-0.5">
              {tr(`当前阶段「${growth.stage.name}」`, `Current stage: ${growth.stage.name}`)} · {growth.stage.desc}
            </p>
            <div className="h-2 rounded-full bg-sage-50 overflow-hidden mt-2">
              <div
                className="h-full rounded-full bg-sage-400 transition-all duration-500"
                style={{ width: `${Math.max(4, growth.progressPct)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mood (can be added post-visit) */}
      <section className="card mb-3">
        <h2 className="text-sm font-medium text-sage-700 mb-3">{tr("这次访问感觉如何？（可选）", "How did this visit feel? (optional)")}</h2>
        {session.mood ? (
          <p className="text-sm text-sage-600">
            {tr("已记录：", "Recorded: ")}
            {moodInfo?.emoji} {moodInfo ? tr(moodInfo.label[0], moodInfo.label[1]) : ""}
          </p>
        ) : (
          <div className="flex gap-2 flex-wrap">
            {MOODS.map((m) => (
              <button
                key={m.value}
                onClick={() => addSessionMood(session.id, m.value)}
                className="chip chip-default flex-col !px-3 !py-2"
                title={tr(m.label[0], m.label[1])}
              >
                <span className="text-lg">{m.emoji}</span>
                <span className="text-[10px]">{tr(m.label[0], m.label[1])}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Photos */}
      <section className="card mb-4">
        <h2 className="text-sm font-medium text-sage-700 mb-3">{tr("自然瞬间照片（可选）", "Nature moment photos (optional)")}</h2>
        {(photoURLs.length > 0 || (session.photoBlobIds?.length ?? 0) > 0) && (
          <div className="flex gap-2 flex-wrap mb-3">
            {session.photoBlobIds?.map((id) => (
              <SummaryPhoto key={id} blobId={id} />
            ))}
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleAddPhoto(file);
            e.target.value = "";
          }}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="btn-secondary text-sm w-full !py-2.5"
        >
          <Camera className="w-4 h-4" />
          {session.photoBlobIds?.length
            ? tr("再拍一张", "Take another photo")
            : tr("拍一张照片记录瞬间", "Take a photo to capture the moment")}
        </button>
      </section>

      {/* Actions */}
      <div className="space-y-2.5">
        {!surveyDone ? (
          <button onClick={() => setShowSurvey(true)} className="btn-secondary w-full text-sm">
            <MessageCircleHeart className="w-4 h-4" />
            {tr("分享这次体验的反馈（可选）", "Share your feedback on this visit (optional)")}
          </button>
        ) : (
          <p className="text-center text-sm text-sage-500 py-2">
            {tr("🌿 谢谢你的反馈，祝你今天愉快", "🌿 Thanks for your feedback — have a lovely day")}
          </p>
        )}
        <button onClick={() => navigate("/journal")} className="btn-primary w-full">
          {tr("查看自然日记", "Open Nature Journal")}
        </button>
      </div>

      {/* Survey sheet */}
      {showSurvey && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setShowSurvey(false)}
          />
          <div className="relative w-full max-w-[440px] bg-cream-100 rounded-t-3xl p-5 pb-8 animate-pop-in max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display text-xl text-sage-800">{tr("简短反馈", "Quick feedback")}</h2>
              <button
                onClick={() => setShowSurvey(false)}
                className="p-1 text-sage-400"
                aria-label={tr("关闭", "Close")}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-sage-400 mb-4">
              {tr("仅用于设计研究，匿名保存在本地 · 每题 1-5 分，可跳过", "For design research only — saved anonymously on this device · score each 1–5, skip any")}
            </p>
            <div className="space-y-4">
              {SURVEY_QUESTIONS.map((q, qi) => (
                <div key={qi}>
                  <p className="text-sm text-sage-700 mb-2">{qi + 1}. {tr(q[0], q[1])}</p>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        onClick={() =>
                          setAnswers((prev) =>
                            prev.map((v, i) => (i === qi ? score : v))
                          )
                        }
                        className={cn(
                          "flex-1 py-2 rounded-xl text-sm transition-all",
                          answers[qi] === score
                            ? "bg-sage-400 text-white font-medium"
                            : "bg-cream-200 text-sage-500"
                        )}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={handleSubmitSurvey}
              className="btn-primary w-full mt-5"
            >
              {tr("提交反馈", "Submit feedback")}
            </button>
            <button
              onClick={() => setShowSurvey(false)}
              className="btn-ghost w-full text-sm mt-2"
            >
              {tr("跳过", "Skip")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
