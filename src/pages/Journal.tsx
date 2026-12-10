// Journal — personal nature journal: unified timeline (visit sessions +
// discoveries + moods + photos), monthly / yearly reports, annual review entry.
// Route: /journal
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Footprints,
  Clock,
  Camera,
  Sparkles,
  ChevronRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore, liveVisitMs } from "@/store/useVisitStore";
import { useTr, useParkById } from "@/i18n";
import { getPhotoURL } from "@/services/photoStorage";
import { MonthlyReport, YearlyReport } from "@/pages/VisitReports";
import { formatDuration, formatDateCN } from "@/lib/visitUtils";
import DemoBadge from "@/components/DemoBadge";
import type { ParkVisitSession, UserDiscovery } from "@/models/types";
import { cn } from "@/lib/utils";

type JournalTab = "timeline" | "monthly" | "yearly";

const TABS: { value: JournalTab; zh: string; en: string }[] = [
  { value: "timeline", zh: "时间线", en: "Timeline" },
  { value: "monthly", zh: "月度报告", en: "Monthly Report" },
  { value: "yearly", zh: "年度报告", en: "Yearly Report" },
];

const MOOD_EMOJI: Record<string, string> = {
  relaxed: "😌",
  happy: "😊",
  curious: "🤔",
  tired: "😴",
  refreshed: "🌿",
};

const END_REASON_LABEL: Record<string, string> = {
  manual: "手动结束",
  geofence: "离开公园",
  stale: "自动结束",
  midnight: "跨天分段",
};

/** Small photo thumbnail with its own ObjectURL lifecycle */
function PhotoThumb({ blobId }: { blobId: string }) {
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
    <div className="w-14 h-14 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0">
      {url ? (
        <img src={url} alt={tr("访问照片", "Visit photo")} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <Camera className="w-4 h-4 text-sage-300" />
        </div>
      )}
    </div>
  );
}

/** A visit session entry in the timeline */
function VisitEntry({ session }: { session: ParkVisitSession }) {
  const navigate = useNavigate();
  const tr = useTr();
  const park = useParkById(session.parkId);
  const parkName = park?.name ?? tr("未知公园", "Unknown park");

  const startTime = new Date(session.startTs);
  const startLabel = `${String(startTime.getHours()).padStart(2, "0")}:${String(
    startTime.getMinutes()
  ).padStart(2, "0")}`;

  return (
    <button
      onClick={() => navigate(`/visit-summary/${session.id}`)}
      className="card w-full text-left active:scale-[0.99] transition-transform"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-sage-50 flex items-center justify-center flex-shrink-0">
          <Footprints className="w-5 h-5 text-sage-500" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-sage-800 truncate">
              {startLabel} · {parkName}
            </p>
            {session.isDemo && <DemoBadge />}
            {session.mood && (
              <span className="text-sm" title={tr("心情", "Mood")}>
                {MOOD_EMOJI[session.mood]}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-sage-400 flex-wrap">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {tr("停留", "Stayed")} {formatDuration(session.durationSeconds)}
            </span>
            {(session.discoveredCount ?? 0) > 0 && (
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {tr(`发现 ${session.discoveredCount} 种植物`, `Found ${session.discoveredCount} plants`)}
              </span>
            )}
            {(session.growthGained ?? 0) > 0 && (
              <span>{tr(`+${session.growthGained} 成长`, `+${session.growthGained} growth`)}</span>
            )}
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-sage-300 flex-shrink-0" />
      </div>
      {(session.photoBlobIds?.length ?? 0) > 0 && (
        <div className="flex gap-2 mt-2.5">
          {session.photoBlobIds!.slice(0, 4).map((id) => (
            <PhotoThumb key={id} blobId={id} />
          ))}
        </div>
      )}
    </button>
  );
}

/** A plant discovery entry in the timeline */
function DiscoveryEntry({ discovery }: { discovery: UserDiscovery }) {
  const navigate = useNavigate();
  const tr = useTr();
  const park = useParkById(discovery.parkId);
  const plant = park?.plants.find((p) => p.id === discovery.plantId);
  const [photoURL, setPhotoURL] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getPhotoURL(discovery.photoBlobId).then((u) => {
      if (active && u) setPhotoURL(u);
    });
    return () => {
      active = false;
    };
  }, [discovery.photoBlobId]);
  useEffect(() => {
    if (!photoURL) return;
    return () => URL.revokeObjectURL(photoURL);
  }, [photoURL]);

  if (!park || !plant) return null;

  return (
    <button
      onClick={() => navigate(`/park/${park.id}/discovered/${plant.id}`)}
      className="card w-full text-left active:scale-[0.99] transition-transform flex items-center gap-3"
    >
      <div className="w-14 h-14 rounded-xl overflow-hidden bg-cream-200 flex-shrink-0">
        {photoURL ? (
          <img src={photoURL} alt={plant.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-sage-300" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-sage-800 truncate">
            {tr(`发现了 ${plant.name}`, `Discovered ${plant.name}`)}
          </p>
          {discovery.isDemo && <DemoBadge />}
        </div>
        <p className="text-xs text-sage-400 mt-0.5 flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {park.name} · {tr("置信度", "confidence")} {Math.round(discovery.verificationResult.confidence * 100)}%
        </p>
      </div>
      <ChevronRight className="w-4 h-4 text-sage-300 flex-shrink-0" />
    </button>
  );
}

/** Unified timeline: visits + discoveries merged, grouped by day */
function TimelineView() {
  const visits = useVisitStore((s) => s.visits);
  const active = useVisitStore((s) => s.active);
  const discoveries = useAppStore((s) => s.discoveries);
  const tr = useTr();
  const activePark = useParkById(active?.parkId);
  const [, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(t);
  }, []);

  type Entry = { ts: number; kind: "visit"; session: ParkVisitSession } | {
    ts: number;
    kind: "discovery";
    discovery: UserDiscovery;
  };

  const dayGroups = useMemo(() => {
    const entries: Entry[] = [
      ...visits.map((session): Entry => ({ ts: session.startTs, kind: "visit", session })),
      ...discoveries.map((discovery): Entry => ({
        ts: discovery.discoveredAt,
        kind: "discovery",
        discovery,
      })),
    ].sort((a, b) => b.ts - a.ts);

    const byDate = new Map<string, Entry[]>();
    for (const e of entries) {
      const d = new Date(e.ts);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;
      const list = byDate.get(key) ?? [];
      list.push(e);
      byDate.set(key, list);
    }
    return [...byDate.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [visits, discoveries]);

  const isEmpty = dayGroups.length === 0 && !active;

  return (
    <div>
      {/* Active visit card */}
      {active && (
        <div className="card mb-3 flex items-center gap-3 bg-sage-700 text-white !bg-sage-700">
          <Footprints className="w-5 h-5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">
              {tr(
                `正在 ${activePark?.name ?? "公园"} 访问中`,
                `Visiting ${activePark?.name ?? "the park"} right now`
              )}
              {active.paused && tr("（已暂停）", " (paused)")}
            </p>
            <p className="text-xs text-white/70 mt-0.5">
              {tr(
                `已停留 ${formatDuration(Math.round(liveVisitMs(active, Date.now()) / 1000))} · 结束后可在这里回顾`,
                `Staying for ${formatDuration(Math.round(liveVisitMs(active, Date.now()) / 1000))} · you can look back here when it ends`
              )}
            </p>
          </div>
        </div>
      )}

      {isEmpty ? (
        <div className="card flex flex-col items-center text-center py-10">
          <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mb-3">
            <CalendarDays className="w-8 h-8 text-sage-400" />
          </div>
          <p className="text-sage-600 mb-1">{tr("自然日记还是空的", "Your nature journal is still empty")}</p>
          <p className="text-sm text-sage-400">
            {tr("每一次公园访问和植物发现都会被温柔地记录下来", "Every park visit and plant discovery is gently recorded here")}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {dayGroups.map(([date, entries]) => (
            <section key={date}>
              <h3 className="font-display text-lg text-sage-800 mb-2">
                {formatDateCN(date)}
              </h3>
              <div className="space-y-2.5">
                {entries.map((e) =>
                  e.kind === "visit" ? (
                    <VisitEntry key={e.session.id} session={e.session} />
                  ) : (
                    <DiscoveryEntry key={e.discovery.id} discovery={e.discovery} />
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Journal() {
  const navigate = useNavigate();
  const tr = useTr();
  const visits = useVisitStore((s) => s.visits);
  const discoveries = useAppStore((s) => s.discoveries);

  const [tab, setTab] = useState<JournalTab>("timeline");

  // Annual review entry card data
  const totalSeconds = useMemo(
    () => visits.reduce((sum, v) => sum + v.durationSeconds, 0),
    [visits]
  );
  const hasData = visits.length > 0 || discoveries.length > 0;

  return (
    <div className="animate-fade-in px-4 pt-4">
      <header className="mb-4">
        <h1 className="font-display text-3xl text-sage-800">{tr("自然日记", "Nature Journal")}</h1>
      </header>

      {/* Annual review entry */}
      <button
        onClick={() => navigate("/annual-review")}
        className="card w-full mb-4 text-left active:scale-[0.99] transition-transform bg-sage-700 text-white !bg-sage-700"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-display text-lg">{tr("年度自然回顾", "Annual Nature Review")}</p>
            <p className="text-xs text-white/70 mt-0.5">
              {hasData
                ? tr(
                    `今年已与自然相伴 ${formatDuration(totalSeconds)} · 生成你的回顾卡片`,
                    `You've spent ${formatDuration(totalSeconds)} with nature this year · Create your review card`
                  )
                : tr("开始你的公园访问后，这里会生成你的年度故事", "Your annual story will grow here once you start visiting parks")}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
        </div>
      </button>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={cn("chip", tab === t.value ? "chip-active" : "chip-default")}
          >
            {tr(t.zh, t.en)}
          </button>
        ))}
      </div>

      {tab === "timeline" && <TimelineView />}
      {tab === "monthly" && <MonthlyReport />}
      {tab === "yearly" && <YearlyReport />}
    </div>
  );
}
