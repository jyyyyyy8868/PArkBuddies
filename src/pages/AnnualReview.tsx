// Annual nature review — story-style cards + savable share image.
// Route: /annual-review
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Download, Sparkles, Leaf } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore } from "@/store/useVisitStore";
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
  const parks = useAppStore((s) => s.parks);
  const growthPoints = useAppStore((s) => s.growthPoints);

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
      ? `${formatDuration(withPhoto.durationSeconds)}的${memoryPark ?? "公园"}时光`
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
  }, [visits, discoveries, parks, growthPoints]);
}

export default function AnnualReview() {
  const navigate = useNavigate();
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
          title: "今年，你在自然中度过了",
          value: formatDuration(data.totalSeconds),
          sub: "每一次散步、发呆和休息都算数",
        },
        {
          icon: "🚶",
          title: "你一共到访了公园",
          value: `${data.totalVisits} 次`,
          sub: `探索了 ${data.parkCount} 个不同的公园`,
        },
        {
          icon: "⭐",
          title: "你最常去的公园",
          value: data.topParkName || "—",
          sub: data.topParkName ? "它是你今年的自然据点" : "",
        },
        {
          icon: "🔍",
          title: "你发现了",
          value: `${data.plantCount} 种植物`,
          sub: data.plantCount > 0 ? "它们已经成为你的图鉴收藏" : "",
        },
        {
          icon: data.memoryText ? "✨" : "☁️",
          title: "最值得纪念的瞬间",
          value: data.memoryText || "还在路上",
          sub: data.memoryText
            ? undefined
            : "下次访问时拍张照片，这里就会留下你的回忆",
        },
        {
          icon: data.buddyIcon,
          title: "ParkBuddy 陪你成长为了",
          value: `「${data.buddyStageName}」`,
          sub: "没有惩罚，只有陪伴",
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
        nickname: nickname || "ParkBuddies 用户",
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
          日记
        </button>
        <span className="text-sm text-sage-300">·</span>
        <span className="text-sm text-sage-500">{year} 年度回顾</span>
      </header>

      {!hasData ? (
        <div className="card flex flex-col items-center text-center py-12">
          <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mb-3">
            <Leaf className="w-8 h-8 text-sage-400" />
          </div>
          <p className="text-sage-600 mb-1">{year} 年的自然故事还没开始</p>
          <p className="text-sm text-sage-400 mb-6 max-w-xs">
            完成一次公园访问后，这里会为你生成属于你的年度回顾
          </p>
          <button onClick={() => navigate("/home")} className="btn-primary">
            去开始一次访问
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
                <img src={memoryURL} alt="纪念瞬间" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Slide navigation */}
          <div className="flex items-center justify-center gap-4 mt-3 mb-4">
            <button
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
              disabled={slide === 0}
              className="btn-ghost !px-3 disabled:opacity-30"
              aria-label="上一张"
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
              aria-label="下一张"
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
            {generating ? "生成中…" : "生成并保存回顾图片"}
          </button>
          <p className="text-xs text-sage-400 text-center mt-2 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3" />
            一张可以保存或分享的 {year} 自然回顾海报
          </p>
        </>
      )}
    </div>
  );
}
