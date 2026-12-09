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
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useVisitStore } from "@/store/useVisitStore";
import { useResearchStore } from "@/store/useResearchStore";
import { exportEventsCsv, exportFeedbackCsv } from "@/lib/researchExport";
import { computeAchievements } from "@/lib/achievements";
import { getGrowthStage } from "@/lib/buddyGrowth";
import { formatDuration } from "@/lib/visitUtils";
import DemoBadge from "@/components/DemoBadge";
import { PENDING_REAL_SERVICES } from "@/services/serviceFactory";
import { cn } from "@/lib/utils";

export default function Profile() {
  const navigate = useNavigate();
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
      "确定要删除所有个人记录吗？\n此操作无法撤销，包括探索记录、照片、访园日记和角色成长。"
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

  let locationStatus = "未开启";
  if (locationRequested && userLocation) {
    locationStatus = userLocation.isDemo ? "演示" : "已开启";
  }

  const statCards = [
    {
      icon: Footprints,
      label: "自然时长",
      value: formatDuration(totalSeconds).replace("不足1分钟", "<1分钟"),
      color: "#7C9885",
    },
    {
      icon: Sprout,
      label: "发现植物",
      value: discoveries.length,
      color: "#a0845c",
    },
    {
      icon: Trophy,
      label: "已解锁成就",
      value: `${unlockedCount}/${achievements.length}`,
      color: "#F0D77B",
    },
  ];

  return (
    <div className="animate-fade-in px-4 pt-4 space-y-4">
      {/* Header */}
      <header>
        <h1 className="font-display text-3xl text-sage-800">我的</h1>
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
            <p className="text-xs text-sage-400 mt-1">点击昵称可以修改</p>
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

      {/* ParkBuddy growth */}
      <section className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-base text-sage-700">ParkBuddy 成长记录</h2>
          <button
            onClick={() => navigate("/garden")}
            className="text-xs text-sage-400 flex items-center"
          >
            <Home className="w-3.5 h-3.5 mr-0.5" />
            去小屋
          </button>
        </div>
        {growthEntries.length === 0 ? (
          <p className="text-xs text-sage-400">
            完成公园访问、发现植物或记录自然瞬间，你的伙伴就会慢慢成长（永远不会倒退）
          </p>
        ) : (
          <div className="space-y-3">
            {growthEntries.map(({ park, points, growth }) => (
              <div key={park!.id} className="flex items-center gap-3">
                <span className="text-xl flex-shrink-0">{growth.stage.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-sage-800 truncate">
                      {park!.name} · {growth.stage.name}
                    </p>
                    <span className="text-xs text-sage-400 flex-shrink-0">
                      {points} 点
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
        <h2 className="font-serif text-base text-sage-700 mb-3">
          成就与里程碑（{unlockedCount}/{achievements.length}）
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={cn(
                "rounded-2xl p-3 border transition-all",
                a.unlocked
                  ? "bg-sage-50 border-sage-200"
                  : "bg-cream-200/40 border-dashed border-sage-100"
              )}
            >
              <div className="flex items-center gap-2">
                <span className={cn("text-xl", !a.unlocked && "opacity-30 grayscale")}>
                  {a.icon}
                </span>
                <div className="min-w-0">
                  <p
                    className={cn(
                      "text-xs font-medium truncate",
                      a.unlocked ? "text-sage-800" : "text-sage-400"
                    )}
                  >
                    {a.name}
                  </p>
                  <p className="text-[10px] text-sage-400 truncate">{a.desc}</p>
                </div>
              </div>
              {!a.unlocked && a.target > 1 && (
                <p className="text-[10px] text-sage-400 mt-1.5">
                  {a.current}/{a.target}
                  {a.id.includes("hour") || a.id.includes("halfday")
                    ? ` （${Math.floor(a.current / 3600)}h${Math.floor((a.current % 3600) / 60)}m）`
                    : ""}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Research / user testing data */}
      <section className="card">
        <h2 className="font-serif text-base text-sage-700 mb-2">用户测试数据</h2>
        <p className="text-xs text-sage-400 mb-3">
          在获得测试者同意后，匿名记录本地使用行为（访问、识别、提示、问卷），仅用于设计研究，可随时导出或清空。
        </p>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-sage-700">记录使用数据</p>
          <button
            onClick={() => setConsent(!researchConsent)}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative",
              researchConsent ? "bg-sage-400" : "bg-cream-300"
            )}
            aria-label="切换记录开关"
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
          <span>行为事件 {researchEvents.length} 条</span>
          <span>反馈问卷 {researchFeedback.length} 份</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportEventsCsv}
            className="btn-secondary flex-1 !py-2 text-xs"
            disabled={researchEvents.length === 0}
          >
            <Download className="w-3.5 h-3.5" />
            导出行为 CSV
          </button>
          <button
            onClick={exportFeedbackCsv}
            className="btn-secondary flex-1 !py-2 text-xs"
            disabled={researchFeedback.length === 0}
          >
            <Download className="w-3.5 h-3.5" />
            导出问卷 CSV
          </button>
        </div>
        {(researchEvents.length > 0 || researchFeedback.length > 0) && (
          <button
            onClick={() => {
              if (window.confirm("确定清空测试数据？此操作无法撤销。")) {
                clearResearch();
              }
            }}
            className="btn-ghost w-full text-xs text-sage-400 mt-2"
          >
            清空测试数据
          </button>
        )}
      </section>

      {/* Permission management */}
      <section className="card">
        <h2 className="font-serif text-base text-sage-700 mb-3">权限管理</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Navigation className="w-4 h-4 text-sage-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm text-sage-700">定位</p>
                <p className="text-xs text-sage-400">
                  仅前台定位，不后台追踪 · 不开启也能手动选择公园
                </p>
              </div>
            </div>
            <span
              className={cn(
                "text-xs flex-shrink-0",
                locationStatus === "未开启"
                  ? "text-sage-400"
                  : locationStatus === "演示"
                  ? "text-honey-500"
                  : "text-sage-600"
              )}
            >
              {locationLoading ? "定位中…" : locationStatus}
            </span>
          </div>
          {!locationRequested && (
            <button
              onClick={() => requestLocation()}
              className="btn-secondary text-sm w-full !py-2"
              disabled={locationLoading}
            >
              <Navigation className="w-4 h-4" />
              开启定位
            </button>
          )}
          <div className="flex items-center justify-between pt-3 border-t border-sage-100">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Camera className="w-4 h-4 text-sage-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-sm text-sage-700">相机</p>
                <p className="text-xs text-sage-400">拍照识别植物时按需授权</p>
              </div>
            </div>
            <span className="text-xs text-sage-400 flex-shrink-0">按需</span>
          </div>
        </div>
      </section>

      {/* Demo mode */}
      <section className="card">
        <div className="flex items-center gap-2 mb-3">
          <DemoBadge label="演示模式" />
          <h2 className="font-serif text-base text-sage-700">以下能力使用演示数据</h2>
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
          接入真实识别服务后，验证与奖励判定将交由服务端处理
        </p>
      </section>

      {/* Data management */}
      <section className="card">
        <h2 className="font-serif text-base text-sage-700 mb-3">数据管理</h2>
        <button
          onClick={handleDeleteData}
          disabled={deleting}
          className="btn-secondary w-full !bg-red-50 !text-red-600 hover:!bg-red-100"
        >
          <Trash2 className="w-4 h-4" />
          {deleting ? "删除中…" : "删除所有个人记录"}
        </button>
        <p className="text-xs text-sage-400 mt-2">
          此操作无法撤销，包括探索记录、照片、访园日记和角色成长
        </p>
      </section>

      {/* About */}
      <section className="card text-center">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <Info className="w-4 h-4 text-sage-400" />
          <h2 className="font-display text-lg text-sage-800">Park Buddies</h2>
        </div>
        <p className="text-sm text-sage-600">你不必刻意寻找自然，它一直都在</p>
        <p className="text-xs text-sage-400 mt-2">V2.0 · Demo Version</p>
      </section>
    </div>
  );
}
