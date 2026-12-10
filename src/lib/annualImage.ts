// Annual review shareable image generator (canvas → PNG data URL)
// Draws a self-contained 900x1200 poster the user can save.
// All drawn text is lang-aware (zh default, en when app language is English).

import { currentLang } from "@/store/useLangStore";

export interface AnnualReviewImageData {
  year: string;
  /** Total nature time in seconds */
  totalSeconds: number;
  totalVisits: number;
  parkCount: number;
  topParkName: string;
  plantCount: number;
  /** Most memorable moment text (photo caption / park+date), may be empty */
  memoryText: string;
  buddyStageName: string;
  buddyIcon: string;
  nickname: string;
}

function formatHours(seconds: number): string {
  const en = currentLang() === "en";
  if (seconds < 60) return en ? "under 1 minute" : "不到 1 分钟";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return en ? `${minutes} min` : `${minutes} 分钟`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (en) return rest > 0 ? `${hours} hr ${rest} min` : `${hours} hr`;
  return rest > 0 ? `${hours} 小时 ${rest} 分钟` : `${hours} 小时`;
}

export function generateAnnualReviewImage(data: AnnualReviewImageData): string {
  const W = 900;
  const H = 1200;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const en = currentLang() === "en";
  const SAGE = "#7C9885";
  const SAGE_DARK = "#445548";
  const CREAM = "#FAF7F0";
  const HONEY = "#F0D77B";

  // Background
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, W, H);

  // Top rounded band
  ctx.fillStyle = SAGE;
  ctx.beginPath();
  ctx.roundRect(0, 0, W, 300, [0, 0, 48, 48]);
  ctx.fill();
  // Decorative circles
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(780, 90, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(120, 260, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Header text
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "400 28px 'Noto Sans SC', sans-serif";
  ctx.fillText(en ? "ParkBuddies · Annual Nature Review" : "ParkBuddies · 年度自然回顾", W / 2, 100);
  ctx.font = "700 96px 'Noto Sans SC', sans-serif";
  ctx.fillText(`${data.year}`, W / 2, 200);
  ctx.font = "400 26px 'Noto Sans SC', sans-serif";
  ctx.globalAlpha = 0.92;
  ctx.fillText(en ? "You never have to look for nature — it's always there" : "你不必刻意寻找自然，它一直都在", W / 2, 248);
  ctx.globalAlpha = 1;

  // Hero stat: total nature time
  ctx.textAlign = "center";
  ctx.fillStyle = SAGE_DARK;
  ctx.font = "400 26px 'Noto Sans SC', sans-serif";
  ctx.fillText(en ? "This year, you spent this much time in nature" : "今年，你在自然中度过了", W / 2, 390);
  ctx.font = "700 64px 'Noto Sans SC', sans-serif";
  ctx.fillStyle = SAGE;
  ctx.fillText(formatHours(data.totalSeconds), W / 2, 460);

  // Stat rows
  const rows: [string, string, string][] = [
    ["🚶", en ? "Park visits" : "到访公园", en ? `${data.totalVisits} visits` : `${data.totalVisits} 次`],
    ["🗺️", en ? "Parks explored" : "探索过的公园", en ? `${data.parkCount} parks` : `${data.parkCount} 个`],
    ["⭐", en ? "Favorite park" : "最常去的公园", data.topParkName || "—"],
    ["🌿", en ? "Plants discovered" : "发现的植物", en ? `${data.plantCount} plants` : `${data.plantCount} 种`],
    [
      `${data.buddyIcon} `,
      en ? "ParkBuddy's growth" : "ParkBuddy 的成长",
      en ? `Grew into ${data.buddyStageName}` : `成长为「${data.buddyStageName}」`,
    ],
  ];

  let y = 560;
  ctx.textAlign = "left";
  for (const [icon, label, value] of rows) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(80, y, W - 160, 92, 24);
    ctx.shadowColor = "rgba(68,85,72,0.08)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.font = "400 40px sans-serif";
    ctx.fillText(icon, 110, y + 60);
    ctx.fillStyle = "#8a9a90";
    ctx.font = "400 26px 'Noto Sans SC', sans-serif";
    ctx.fillText(label, 170, y + 60);
    ctx.textAlign = "right";
    ctx.fillStyle = SAGE_DARK;
    ctx.font = "500 28px 'Noto Sans SC', sans-serif";
    ctx.fillText(value, W - 110, y + 60);
    ctx.textAlign = "left";
    y += 112;
  }

  // Memorable moment
  if (data.memoryText) {
    ctx.fillStyle = HONEY;
    ctx.beginPath();
    ctx.roundRect(80, y + 10, W - 160, 110, 24);
    ctx.fill();
    ctx.fillStyle = "#7a6420";
    ctx.font = "400 24px 'Noto Sans SC', sans-serif";
    ctx.fillText(en ? "✨ Most memorable moment" : "✨ 最值得纪念的瞬间", 110, y + 50);
    ctx.font = "500 26px 'Noto Sans SC', sans-serif";
    const text = data.memoryText.length > 22 ? `${data.memoryText.slice(0, 22)}…` : data.memoryText;
    ctx.fillText(text, 110, y + 92);
  }

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = "#a8b5ad";
  ctx.font = "400 22px 'Noto Sans SC', sans-serif";
  ctx.fillText(en ? `In nature with ${data.nickname} · ParkBuddies` : `与 ${data.nickname} 的自然相伴 · ParkBuddies`, W / 2, H - 60);

  return canvas.toDataURL("image/png");
}
