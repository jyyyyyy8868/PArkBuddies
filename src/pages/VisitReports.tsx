// Monthly and yearly reports — total dwell time per park and overall totals
// Both include a per-park duration breakdown (color bars), yearly report adds a monthly trend
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Footprints } from "lucide-react";
import { useVisitStore } from "@/store/useVisitStore";
import { useTr, useParks } from "@/i18n";
import DemoBadge from "@/components/DemoBadge";
import {
  formatDuration,
  sumVisitsByPark,
  sumVisitsByMonth,
  type ParkBreakdown,
} from "@/lib/visitUtils";
import { cn } from "@/lib/utils";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Period picker: prev/next arrows, next is disabled when it would exceed the current time */
function PeriodPicker({
  label,
  onPrev,
  onNext,
  nextDisabled,
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  nextDisabled: boolean;
}) {
  const tr = useTr();
  return (
    <div className="flex items-center justify-between mb-4">
      <button
        onClick={onPrev}
        className="btn-ghost px-3"
        aria-label={tr("上一期", "Previous period")}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <h3 className="font-display text-xl text-sage-800">{label}</h3>
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="btn-ghost px-3 disabled:opacity-30"
        aria-label={tr("下一期", "Next period")}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

/** Per-park duration breakdown (color bars, widths scaled against the largest value) */
function ParkBreakdownList({ breakdown }: { breakdown: ParkBreakdown[] }) {
  const tr = useTr();
  const maxSeconds = Math.max(...breakdown.map((b) => b.totalSeconds));
  return (
    <div className="space-y-3">
      {breakdown.map((b) => (
        <div key={b.parkId}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: b.park?.themeColor ?? "#7C9885" }}
              />
              <span className="text-sm text-sage-800 truncate">{b.park?.name ?? tr("未知公园", "Unknown park")}</span>
              {b.isDemo && <DemoBadge />}
            </div>
            <span className="text-sm text-sage-600 flex-shrink-0">
              {formatDuration(b.totalSeconds)}
              <span className="text-xs text-sage-400 ml-1">{tr(`${b.visitCount} 次`, `${b.visitCount} visits`)}</span>
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-sage-50 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(4, (b.totalSeconds / maxSeconds) * 100)}%`,
                backgroundColor: b.park?.themeColor ?? "#7C9885",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyReport({ text }: { text: string }) {
  return (
    <div className="card flex flex-col items-center text-center py-10">
      <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mb-3">
        <Footprints className="w-8 h-8 text-sage-400" />
      </div>
      <p className="text-sage-600">{text}</p>
    </div>
  );
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

// ===========================================================================
// Monthly report
// ===========================================================================

export function MonthlyReport() {
  const tr = useTr();
  const parks = useParks();
  const visits = useVisitStore((s) => s.visits);

  const now = new Date();
  const currentYm = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}`;
  const [ym, setYm] = useState(currentYm);

  const monthVisits = useMemo(
    () => visits.filter((v) => v.date.startsWith(ym)),
    [visits, ym]
  );
  const breakdown = sumVisitsByPark(monthVisits, parks);
  const totalSeconds = breakdown.reduce((sum, b) => sum + b.totalSeconds, 0);
  const totalVisits = monthVisits.length;

  const shiftMonth = (delta: number) => {
    const [y, m] = ym.split("-").map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    setYm(`${d.getFullYear()}-${pad2(d.getMonth() + 1)}`);
  };

  const [year, month] = ym.split("-").map(Number);

  return (
    <div>
      <PeriodPicker
        label={tr(`${year}年${month}月`, `${MONTHS[month - 1]} ${year}`)}
        onPrev={() => shiftMonth(-1)}
        onNext={() => shiftMonth(1)}
        nextDisabled={ym >= currentYm}
      />

      {totalVisits === 0 ? (
        <EmptyReport text={tr("这个月还没有公园记录", "No park visits recorded this month yet")} />
      ) : (
        <>
          {/* Total card */}
          <div className="card mb-4 flex items-stretch gap-3">
            <div className="flex-1 flex flex-col justify-center">
              <p className="text-xs text-sage-400 mb-1">{tr("本月总时长", "Total time this month")}</p>
              <p className="font-display text-2xl text-sage-800">
                {formatDuration(totalSeconds)}
              </p>
            </div>
            <div className="w-px bg-sage-100" />
            <div className="flex-1 flex flex-col justify-center items-end">
              <p className="text-xs text-sage-400 mb-1">{tr(`入园 ${totalVisits} 次`, `${totalVisits} visits`)}</p>
              <p className="text-sm text-sage-600">{tr(`去过 ${breakdown.length} 个公园`, `${breakdown.length} parks visited`)}</p>
            </div>
          </div>

          {/* Per-park breakdown */}
          <div className="card">
            <h4 className="text-sm font-medium text-sage-700 mb-3">{tr("各公园停留时长", "Time at each park")}</h4>
            <ParkBreakdownList breakdown={breakdown} />
          </div>
        </>
      )}
    </div>
  );
}

// ===========================================================================
// Yearly report
// ===========================================================================

export function YearlyReport() {
  const tr = useTr();
  const parks = useParks();
  const visits = useVisitStore((s) => s.visits);

  const currentYear = String(new Date().getFullYear());
  const [year, setYear] = useState(currentYear);

  const yearVisits = useMemo(
    () => visits.filter((v) => v.date.startsWith(`${year}-`)),
    [visits, year]
  );
  const breakdown = sumVisitsByPark(yearVisits, parks);
  const totalSeconds = breakdown.reduce((sum, b) => sum + b.totalSeconds, 0);
  const totalVisits = yearVisits.length;

  // Monthly trend
  const monthSeconds = sumVisitsByMonth(yearVisits, year);
  const maxMonthSeconds = Math.max(...monthSeconds, 1);

  return (
    <div>
      <PeriodPicker
        label={tr(`${year}年`, String(year))}
        onPrev={() => setYear(String(Number(year) - 1))}
        onNext={() => setYear(String(Number(year) + 1))}
        nextDisabled={Number(year) >= Number(currentYear)}
      />

      {totalVisits === 0 ? (
        <EmptyReport text={tr("这一年还没有公园记录", "No park visits recorded this year yet")} />
      ) : (
        <>
          {/* Total card */}
          <div className="card mb-4 flex items-stretch gap-3">
            <div className="flex-1 flex flex-col justify-center">
              <p className="text-xs text-sage-400 mb-1">{tr("今年总时长", "Total time this year")}</p>
              <p className="font-display text-2xl text-sage-800">
                {formatDuration(totalSeconds)}
              </p>
            </div>
            <div className="w-px bg-sage-100" />
            <div className="flex-1 flex flex-col justify-center items-end">
              <p className="text-xs text-sage-400 mb-1">{tr(`入园 ${totalVisits} 次`, `${totalVisits} visits`)}</p>
              <p className="text-sm text-sage-600">{tr(`去过 ${breakdown.length} 个公园`, `${breakdown.length} parks visited`)}</p>
            </div>
          </div>

          {/* Monthly trend */}
          <div className="card mb-4">
            <h4 className="text-sm font-medium text-sage-700 mb-3">{tr("每月停留时长", "Time each month")}</h4>
            <div className="flex items-end gap-1.5 h-24">
              {monthSeconds.slice(1).map((seconds, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "w-full rounded-t-md transition-all duration-500",
                      seconds > 0 ? "bg-sage-400" : "bg-sage-100"
                    )}
                    style={{
                      height: `${Math.max(6, (seconds / maxMonthSeconds) * 80)}px`,
                    }}
                    title={tr(`${i + 1}月 ${formatDuration(seconds)}`, `${MONTHS[i]} · ${formatDuration(seconds)}`)}
                  />
                  <span className="text-[10px] text-sage-400">{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Per-park breakdown */}
          <div className="card">
            <h4 className="text-sm font-medium text-sage-700 mb-3">{tr("各公园停留时长", "Time at each park")}</h4>
            <ParkBreakdownList breakdown={breakdown} />
          </div>
        </>
      )}
    </div>
  );
}
