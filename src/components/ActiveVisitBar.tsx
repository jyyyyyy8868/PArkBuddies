// Floating active-visit bar — shown above the bottom nav whenever a visit is running.
// Lets the user pause / resume / end the visit from any page.
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pause, Play, Square } from "lucide-react";
import { useVisitStore, liveVisitMs } from "@/store/useVisitStore";
import { useAppStore } from "@/store/useAppStore";
import { useTr, useLang, trPark } from "@/i18n";
import DemoBadge from "@/components/DemoBadge";

function formatClock(ms: number): string {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export default function ActiveVisitBar() {
  const navigate = useNavigate();
  const tr = useTr();
  const lang = useLang();
  const active = useVisitStore((s) => s.active);
  const pauseVisit = useVisitStore((s) => s.pauseVisit);
  const resumeVisit = useVisitStore((s) => s.resumeVisit);
  const endVisit = useVisitStore((s) => s.endVisit);
  const activePark = useAppStore((s) =>
    s.parks.find((p) => p.id === active?.parkId)
  );

  // Ticking clock for live duration
  const [, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!active) return null;
  const parkName = activePark ? trPark(activePark, lang).name : undefined;

  const handleEnd = () => {
    const sessionId = endVisit();
    if (sessionId) {
      navigate(`/visit-summary/${sessionId}`);
    } else {
      // Visit too short to record — go back home
      navigate("/home");
    }
  };

  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[440px] px-4 z-40">
      <div className="bg-sage-700 text-white rounded-2xl shadow-soft px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                active.paused ? "bg-honey-400" : "bg-green-300 animate-pulse"
              }`}
            />
            <p className="text-sm font-medium truncate">
              {active.paused ? tr("已暂停 · ", "Paused · ") : tr("正在记录 · ", "Recording · ")}
              {parkName ?? tr("公园", "park")}
            </p>
            {active.isDemo && <DemoBadge />}
          </div>
          <p className="font-display text-2xl mt-0.5 tabular-nums">
            {formatClock(liveVisitMs(active, Date.now()))}
          </p>
        </div>
        {active.paused ? (
          <button
            onClick={resumeVisit}
            className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
            aria-label={tr("继续", "Resume")}
          >
            <Play className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={pauseVisit}
            className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
            aria-label={tr("暂停", "Pause")}
          >
            <Pause className="w-5 h-5" />
          </button>
        )}
        <button
          onClick={handleEnd}
          className="p-2.5 rounded-full bg-white text-sage-700 hover:bg-cream-100 transition-colors"
          aria-label={tr("结束访问", "End visit")}
        >
          <Square className="w-5 h-5" fill="currentColor" />
        </button>
      </div>
    </div>
  );
}
