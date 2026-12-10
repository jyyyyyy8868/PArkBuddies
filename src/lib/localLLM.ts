// Local in-browser LLM via WebLLM (WebGPU).
// Downloaded once into the browser cache (IndexedDB), then runs fully offline:
// no API key, no rate limits. Optional — the chat falls back to the free cloud
// AI and the offline companion when this is not downloaded.
import type { ChatMessage } from "./buddyChat";
import { systemPrompt } from "./buddyChat";
import { currentLang } from "@/store/useLangStore";

export const LOCAL_LLM_KEY = "park-buddies-local-llm";

export const LOCAL_MODELS = [
  {
    id: "Qwen2.5-0.5B-Instruct-q4f16_1-MLC",
    label: "轻量版 · 约 500MB，下载快",
    labelEn: "Lite · ~500MB, quick download",
    size: "约 500MB",
  },
  {
    id: "Qwen2.5-1.5B-Instruct-q4f16_1-MLC",
    label: "标准版 · 约 1GB，更聪明",
    labelEn: "Standard · ~1GB, smarter",
    size: "约 1GB",
  },
];

/** Lang-aware display label for a local model option */
export function localModelLabel(m: (typeof LOCAL_MODELS)[number]): string {
  return currentLang() === "en" ? m.labelEn : m.label;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let engine: any = null;
let engineModelId: string | null = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let initPromise: Promise<any> | null = null;

export function getLocalModelId(): string | null {
  try {
    const raw = localStorage.getItem(LOCAL_LLM_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setLocalModelId(id: string | null): void {
  try {
    if (id) localStorage.setItem(LOCAL_LLM_KEY, JSON.stringify(id));
    else localStorage.removeItem(LOCAL_LLM_KEY);
  } catch {
    // ignore
  }
}

export function hasWebGPU(): boolean {
  return typeof navigator !== "undefined" && "gpu" in navigator;
}

/** Whether a downloaded local model is loaded and ready to answer */
export function isLocalReady(): boolean {
  return engine !== null && engineModelId === getLocalModelId();
}

export async function ensureEngine(
  modelId: string,
  onProgress?: (progressText: string, pct: number) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> {
  if (engine && engineModelId === modelId) return engine;
  if (initPromise && engineModelId === modelId) return initPromise;

  initPromise = (async () => {
    const webllm = await import("@mlc-ai/web-llm");
    const eng = await webllm.CreateMLCEngine(modelId, {
      initProgressCallback: (report: { text?: string; progress?: number }) => {
        onProgress?.(
          report.text ?? (currentLang() === "en" ? "Loading…" : "加载中…"),
          Math.round((report.progress ?? 0) * 100)
        );
      },
    });
    engine = eng;
    engineModelId = modelId;
    setLocalModelId(modelId);
    return eng;
  })();

  try {
    return await initPromise;
  } catch (e) {
    initPromise = null;
    throw e;
  }
}

/** Delete the cached model weights and reset the local AI setting */
export async function removeLocalModel(): Promise<void> {
  try {
    if (engine?.unload) await engine.unload();
  } catch {
    // ignore
  }
  engine = null;
  engineModelId = null;
  initPromise = null;
  const id = getLocalModelId();
  setLocalModelId(null);
  try {
    if (id) {
      const webllm = await import("@mlc-ai/web-llm");
      await webllm.deleteModelAllInfoInCache(id);
    }
  } catch {
    // cache cleanup is best-effort
  }
}

/** Generate a reply with the local model (persona identical to the cloud AI) */
export async function localReply(history: ChatMessage[]): Promise<string> {
  const eng = engine;
  if (!eng) throw new Error("local model not ready");
  const messages = [
    { role: "system", content: systemPrompt() },
    ...history
      .filter((m) => m.role !== "note")
      .slice(-10)
      .map((m) => ({
        role: m.role === "buddy" ? ("assistant" as const) : ("user" as const),
        content: m.text,
      })),
  ];
  const res = await eng.chat.completions.create({
    messages,
    temperature: 0.8,
    max_tokens: 220,
  });
  const text = res?.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("empty reply");
  return text;
}
