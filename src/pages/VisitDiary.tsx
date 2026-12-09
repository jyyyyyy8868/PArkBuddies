// Visit diary — records of "how long was spent at which park on which date"
// Top shows current tracking status card, below is a timeline grouped by day
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation, MapPin, Footprints, Clock } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore } from "@/store/useVisitStore";
import DemoBadge from "@/components/DemoBadge";
import { formatDuration, formatDateCN, groupVisitsByDay, liveVisitSeconds } from "@/lib/visitUtils";

export default function VisitDiary() {
  const navigate = useNavigate();
  const parks = useAppStore((s) => s.parks);
  const userLocation = useAppStore((s) => s.userLocation);
  const visits = useVisitStore((s) => s.visits);
  const current = useVisitStore((s) => s.current);

  // Current dwell duration refreshes with the 15s heartbeat
  const [, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(t);
  }, []);
  const now = Date.now();

  const groups = groupVisitsByDay(visits, parks);
  const currentPark = current ? parks.find((p) => p.id === current.parkId) : null;

  return (
    <div>
      {/* Tracking status card */}
      {!userLocation ? (
        <div className="card mb-4 flex flex-col items-center text-center py-5">
          <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center mb-3">
            <Navigation className="w-6 h-6 text-sage-400" />
          </div>
          <p className="text-sm text-sage-600 mb-4">
            开启定位后，进入公园会自动记录你的停留时长
          </p>
          <button onClick={() => navigate("/explore")} className="btn-primary text-sm px-5 py-2">
            去开启定位
          </button>
        </div>
      ) : current ? (
        <div className="card mb-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center flex-shrink-0">
            <Footprints className="w-5 h-5 text-sage-500 animate-breathe" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-medium text-sage-800 truncate">
                正在 {currentPark?.name ?? "公园"} 中
              </p>
              {current.isDemo && <DemoBadge />}
            </div>
            <p className="text-xs text-sage-500 mt-0.5 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              已停留 {formatDuration(liveVisitSeconds(current, now))}
            </p>
          </div>
          <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sage-400" />
          </span>
        </div>
      ) : (
        <div className="card mb-4 flex items-center gap-3 py-3">
          <div className="w-10 h-10 rounded-full bg-cream-200 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-sage-300" />
          </div>
          <p className="text-sm text-sage-500">
            当前不在公园范围内，进入公园后会自动开始记录
          </p>
        </div>
      )}

      {/* Diary timeline */}
      {groups.length === 0 ? (
        <div className="card flex flex-col items-center text-center py-10">
          <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mb-3">
            <Footprints className="w-8 h-8 text-sage-400" />
          </div>
          <p className="text-sage-600 mb-1">还没有访园记录</p>
          <p className="text-sm text-sage-400">
            去公园走走，这里会写下你的访园日记
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {groups.map((group) => (
            <div key={group.date} className="card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-lg text-sage-800">
                  {formatDateCN(group.date)}
                </h3>
                <span className="text-xs text-sage-500 bg-sage-50 px-2 py-1 rounded-full">
                  共 {formatDuration(group.daySeconds)}
                </span>
              </div>
              <div className="space-y-2">
                {group.entries.map((entry) => (
                  <div key={entry.parkId} className="flex items-center gap-3">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: entry.park?.themeColor ?? "#7C9885" }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-sage-800 truncate">
                          {entry.park?.name ?? "未知公园"}
                        </p>
                        {entry.isDemo && <DemoBadge />}
                      </div>
                      {entry.visitCount > 1 && (
                        <p className="text-xs text-sage-400 mt-0.5">去了 {entry.visitCount} 次</p>
                      )}
                    </div>
                    <span className="text-sm text-sage-600 font-medium flex-shrink-0">
                      {formatDuration(entry.totalSeconds)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
