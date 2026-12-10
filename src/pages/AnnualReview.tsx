// Annual nature review — story-style cards + savable share image.
// Route: /annual-review
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Download, Sparkles, Leaf } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore } from "@/store/useVisitStore";
import { useTr, useLang, useParks } from "@/i18n";
import { getGrowthStage } from "@/lib/buddyGrowth";
import { formatDuration } from "@/lib/visitUtils";
import { generateAnnualReviewImage } from "@/lib/annualImage";
import { getPhotoURL } from "@/services/photoStorage";
import { cn } from "@/lib/utils";

interface ReviewData {
  totalSeconds: number;
  totalVisits: number;
  parkCount: number;
  topParkName: string;
  plantCount: number;
  memoryText: string;
  memoryBlobId: string | null;
  buddyPoints: number;
  buddyStageName: string;
  buddyIcon: string;
}

function useReviewData(): ReviewData {
  const visits = useVisitStore((s) => s.visits);
  const discoveries = useAppStore((s) => s.discoveries);
  const parks = useParks();
  const growthPoints = useAppStore((s) => s.growthPoints);
  const lang = useLang();

  return useMemo(() => {
    const totalSeconds = visits.reduce((sum, v) => sum + v.durationSeconds, 0);
    const parkMap = new Map<string, number>();
    for (const v of visits) {
      parkMap.set(v.parkId, (parkMap.get(v.parkId) ?? 0) + 1);
    }
    let topParkName = "";
    let topCount = 0;
    for (const [parkId, count] of parkMap) {
      if (count > topCount) {
        topCount = count;
        topParkName = parks.find((p) => p.id === parkId)?.name ?? "";
      }
    }

    // Most memorable moment: latest visit with a photo
    const withPhoto = [...visits]
      .filter((v) => (v.photoBlobIds?.length ?? 0) > 0)
      .sort((a, b) => b.startTs - a.startTs)[0];
    const memoryPark = withPhoto
      ? parks.find((p) => p.id === withPhoto.parkId)?.name
      : null;
    const memoryText = withPhoto
      ? lang === "en"
        ? `${formatDuration(withPhoto.durationSeconds)} at ${memoryPark ?? "the park"}`
        : `${formatDuration(withPhoto.durationSeconds)}的${memoryPark ?? "公园"}时光`
      : "";

    // Buddy growth: max stage across parks
    let buddyPoints = 0;
    let bestStageIdx = -1;
    for (const [parkId, points] of Object.entries(growthPoints ?? {})) {
      const idx = getGrowthStage(points).stageIndex;
      if (idx > bestStageIdx) {
        bestStageIdx = idx;
        buddyPoints = points;
      }
    }
    const growth = getGrowthStage(buddyPoints);

    return {
      totalSeconds,
      totalVisits: visits.length,
      parkCount: parkMap.size,
      topParkName,
      plantCount: new Set(discoveries.map((d) => d.plantId)).size,
      memoryText,
      memoryBlobId: withPhoto?.photoBlobIds?.[0] ?? null,
      buddyPoints,
      buddyStageName: growth.stage.name,
      buddyIcon: growth.stage.icon,
    };
  }, [visits, discoveries, parks, growthPoints, lang]);
}

export default function AnnualReview() {
  const navigate = useNavigate();
  const tr = useTr();
  const data = useReviewData();
  const year = String(new Date().getFullYear());
  const nickname = useAppStore((s) => s.user.nickname);
  const visits = useVisitStore((s) => s.visits);
  const discoveries = useAppStore((s) => s.discoveries);

  const hasData = visits.length > 0 || discoveries.length > 0;

  const [slide, setSlide] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [memoryURL, setMemoryURL] = useState<string | null>(null);

  // Load memory photo
  useEffect(() => {
    let active = true;
    if (data.memoryBlobId) {
      getPhotoURL(data.memoryBlobId).then((u) => {
        if (active) setMemoryURL(u);
      });
    }
    return () => {
      active = false;
    };
  }, [data.memoryBlobId]);

  const slides = hasData
    ? [
        {
          icon: "🌿",
          title: tr("今年，你在自然中度过了", "This year, you spent this much time in nature"),
          value: formatDuration(data.totalSeconds),
          sub: tr("每一次散步、发呆和休息都算数", "Every stroll, daydream, and rest counts"),
        },
        {
          icon: "🚶",
          title: tr("你一共到访了公园", "You visited the park"),
          value: tr(`${data.totalVisits} 次`, `${data.totalVisits} visits`),
          sub: tr(`探索了 ${data.parkCount} 个不同的公园`, `Explored ${data.parkCount} different parks`),
        },
        {
          icon: "⭐",
          title: tr("你最常去的公园", "Your most-visited park"),
          value: data.topParkName || "—",
          sub: data.topParkName ? tr("它是你今年的自然据点", "It was your home base in nature this year") : "",
        },
        {
          icon: "🔍",
          title: tr("你发现了", "You discovered"),
          value: tr(`${data.plantCount} 种植物`, `${data.plantCount} plants`),
          sub: data.plantCount > 0 ? tr("它们已经成为你的图鉴收藏", "They've joined your field-guide collection") : "",
        },
        {
          icon: data.memoryText ? "✨" : "☁️",
          title: tr("最值得纪念的瞬间", "The most memorable moment"),
          value: data.memoryText || tr("还在路上", "Still to come"),
          sub: data.memoryText
            ? undefined
            : tr("下次访问时拍张照片，这里就会留下你的回忆", "Take a photo on your next visit and a memory will appear here"),
        },
        {
          icon: data.buddyIcon,
          title: tr("ParkBuddy 陪你成长为了", "ParkBuddy has grown with you into"),
          value: tr(`「${data.buddyStageName}」`, data.buddyStageName),
          sub: tr("没有惩罚，只有陪伴", "No penalties — only companionship"),
        },
      ]
    : [];

  const handleSaveImage = () => {
    setGenerating(true);
    try {
      const dataUrl = generateAnnualReviewImage({
        year,
        totalSeconds: data.totalSeconds,
        totalVisits: data.totalVisits,
        parkCount: data.parkCount,
        topParkName: data.topParkName,
        plantCount: data.plantCount,
        memoryText: data.memoryText,
        buddyStageName: data.buddyStageName,
        buddyIcon: data.buddyIcon,
        nickname: nickname || tr("ParkBuddies 用户", "a ParkBuddies friend"),
      });
      if (dataUrl) {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `parkbuddies-${year}-review.png`;
        a.click();
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="animate-fade-in px-4 pt-4 pb-8">
      {/* Header */}
      <header className="flex items-center gap-2 mb-4">
        <button
          onClick={() => navigate("/journal")}
          className="flex items-center gap-0.5 text-sage-600 text-sm"
        >
          <ChevronLeft className="w-5 h-5" />
          {tr("日记", "Journal")}
        </button>
        <span className="text-sm text-sage-300">·</span>
        <span className="text-sm text-sage-500">{tr(`${year} 年度回顾`, `${year} Annual Review`)}</span>
      </header>

      {!hasData ? (
        <div className="card flex flex-col items-center text-center py-12">
          <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mb-3">
            <Leaf className="w-8 h-8 text-sage-400" />
          </div>
          <p className="text-sage-600 mb-1">{tr(`${year} 年的自然故事还没开始`, `Your ${year} nature story hasn't started yet`)}</p>
          <p className="text-sm text-sage-400 mb-6 max-w-xs">
            {tr("完成一次公园访问后，这里会为你生成属于你的年度回顾", "After your first park visit, your own annual review will appear here")}
          </p>
          <button onClick={() => navigate("/home")} className="btn-primary">
            {tr("去开始一次访问", "Start a visit")}
          </button>
        </div>
      ) : (
        <>
          {/* Story card */}
          <div className="card min-h-[280px] flex flex-col items-center justify-center text-center py-10">
            <span className="text-5xl mb-4">{slides[slide].icon}</span>
            <p className="text-sm text-sage-500">{slides[slide].title}</p>
            <p className="font-display text-3xl text-sage-800 mt-2 max-w-xs text-balance">
              {slides[slide].value}
            </p>
            {slides[slide].sub && (
              <p className="text-xs text-sage-400 mt-3 max-w-xs">{slides[slide].sub}</p>
            )}
            {slides[slide].icon === "✨" && memoryURL && (
              <div className="w-48 h-48 rounded-2xl overflow-hidden mt-4">
                <img src={memoryURL} alt={tr("纪念瞬间", "A memorable moment")} className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Slide navigation */}
          <div className="flex items-center justify-center gap-4 mt-3 mb-4">
            <button
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
              disabled={slide === 0}
              className="btn-ghost !px-3 disabled:opacity-30"
              aria-label={tr("上一张", "Previous slide")}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    i === slide ? "bg-sage-500" : "bg-sage-200"
                  )}
                />
              ))}
            </div>
            <button
              onClick={() => setSlide((s) => Math.min(slides.length - 1, s + 1))}
              disabled={slide === slides.length - 1}
              className="btn-ghost !px-3 disabled:opacity-30"
              aria-label={tr("下一张", "Next slide")}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Save image */}
          <button
            onClick={handleSaveImage}
            disabled={generating}
            className="btn-primary w-full"
          >
            <Download className="w-4 h-4" />
            {generating ? tr("生成中…", "Generating…") : tr("生成并保存回顾图片", "Create & save your review image")}
          </button>
          <p className="text-xs text-sage-400 text-center mt-2 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" />
            {tr(`一张可以保存或分享的 ${year} 自然回顾海报`, `A ${year} nature review poster to save or share`)}
          </p>
        </>
      )}
    </div>
  );
}
