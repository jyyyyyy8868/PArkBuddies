// CSV export for user-testing research data (events + survey feedback)
// Files include a UTF-8 BOM so Excel opens Chinese text correctly.

import { useResearchStore, type ResearchEvent } from "@/store/useResearchStore";

function csvEscape(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function toCsv(header: string[], rows: string[][]): string {
  const lines = [header.join(","), ...rows.map((r) => r.map(csvEscape).join(","))];
  return "\uFEFF" + lines.join("\r\n");
}

function download(filename: string, csv: string): void {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function formatTs(ts: number): string {
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
    `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  );
}

function eventRow(e: ResearchEvent): string[] {
  return [formatTs(e.ts), String(e.ts), e.type, e.meta ? JSON.stringify(e.meta) : ""];
}

/** Export usage events as CSV */
export function exportEventsCsv(): void {
  const { events } = useResearchStore.getState();
  const csv = toCsv(
    ["time", "timestamp", "event_type", "meta"],
    events.map(eventRow)
  );
  download(`parkbuddies-events-${Date.now()}.csv`, csv);
}

/** Export survey feedback as CSV */
export function exportFeedbackCsv(): void {
  const { feedback } = useResearchStore.getState();
  const csv = toCsv(
    ["time", "q1_liked_experience", "q2_interference", "q3_nature_noticed", "q4_favorite_feature", "q5_willing_to_reuse"],
    feedback.map((f) => [
      formatTs(f.ts),
      String(f.answers.q1),
      String(f.answers.q2),
      String(f.answers.q3),
      String(f.answers.q4),
      String(f.answers.q5),
    ])
  );
  download(`parkbuddies-feedback-${Date.now()}.csv`, csv);
}
