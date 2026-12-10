// BuddyChat — bottom sheet chat with ParkBuddy (nature companion).
// Offline warm-reply engine by default; optional real AI via user-supplied
// OpenAI-compatible API key (stored locally, never leaves the device except
// to the configured endpoint).
import { useEffect, useRef, useState } from "react";
import { Send, X, Settings2, Cpu, Trash2 } from "lucide-react";
import {
  buddyGreeting,
  getBuddyReply,
  loadAIConfig,
  saveAIConfig,
  type AIConfig,
  type ChatMessage,
  type ReplyMode,
} from "@/lib/buddyChat";
import {
  LOCAL_MODELS,
  ensureEngine,
  getLocalModelId,
  hasWebGPU,
  isLocalReady,
  localModelLabel,
  removeLocalModel,
} from "@/lib/localLLM";
import { useTr } from "@/i18n";
import { useResearchStore } from "@/store/useResearchStore";

const QUICK_ASKS: { zh: string; en: string }[] = [
  { zh: "我今天有点累", en: "I'm feeling tired today" },
  { zh: "给我一个自然小知识", en: "Tell me a nature fact" },
  { zh: "上海有哪些好逛的公园？", en: "Which Shanghai parks are worth a visit?" },
  { zh: "上海的地貌是什么样的？", en: "What is Shanghai's terrain like?" },
  { zh: "陪我说说话", en: "Keep me company" },
];

export default function BuddyChat({ onClose }: { onClose: () => void }) {
  const tr = useTr();
  const researchLog = useResearchStore((s) => s.log);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "buddy", text: buddyGreeting(), ts: Date.now() },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [config, setConfig] = useState<AIConfig>(
    () => loadAIConfig() ?? { apiKey: "", baseURL: "https://api.deepseek.com/v1", model: "deepseek-chat" }
  );
  const listRef = useRef<HTMLDivElement>(null);
  // Reply source of the latest buddy message (for the header indicator)
  const [lastMode, setLastMode] = useState<ReplyMode | null>(null);
  // Local LLM state (WebGPU in-browser model)
  const [localId, setLocalId] = useState<string | null>(() => getLocalModelId());
  const [localStatus, setLocalStatus] = useState<string>("");
  const [localPct, setLocalPct] = useState<number>(-1);
  const [readyTick, setReadyTick] = useState(0);
  const [showLocalBanner, setShowLocalBanner] = useState(true);
  // Mirror of messages + timestamps used by the delayed cloud retry
  const messagesRef = useRef<ChatMessage[]>(messages);
  const lastSentTsRef = useRef<number>(Date.now());
  const retryTimer = useRef<number | null>(null);

  const localReady = isLocalReady();
  void readyTick; // re-render hook after download finishes

  const modeLabel = loadAIConfig()
    ? tr("专属 AI 模式（自定义接口）", "Private AI mode (custom endpoint)")
    : localReady
      ? tr("本地 AI 模式 · 免费无限", "Local AI mode · free & unlimited")
      : lastMode === "kb"
        ? tr("自然知识库 · 秒答", "Nature knowledge base · instant")
        : lastMode === "local"
          ? tr("离线伙伴模式（云端 AI 限流中）", "Offline companion mode (cloud AI rate-limited)")
          : tr("云端 AI 模式 · 无需密钥", "Cloud AI mode · no key needed");

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    return () => {
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
    };
  }, []);

  /** Download (or reuse) the local model; shared by banner and settings panel */
  async function downloadLocal(modelId: string) {
    setLocalStatus(tr("准备下载…", "Preparing download…"));
    setLocalPct(0);
    try {
      await ensureEngine(modelId, (text, pct) => {
        setLocalStatus(text);
        setLocalPct(pct);
      });
      setLocalId(modelId);
      setLocalPct(-1);
      setLocalStatus("");
      setReadyTick((t) => t + 1);
      setMessages((prev) => [
        ...prev,
        {
          role: "note",
          text: tr(
            "🎉 本地 AI 下载完成！以后聊天免费无限，断网也能用",
            "🎉 Local AI downloaded! Chatting is now free & unlimited, even offline"
          ),
          ts: Date.now(),
        },
      ]);
    } catch {
      setLocalStatus(tr("下载失败，请检查网络后重试", "Download failed — check your connection and try again"));
      setLocalPct(-1);
    }
  }

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    const userMsg: ChatMessage = { role: "user", text: trimmed, ts: Date.now() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setSending(true);
    lastSentTsRef.current = userMsg.ts;
    try {
      const { text: reply, mode } = await getBuddyReply(next);
      researchLog("ai_chat_message", { mode, length: trimmed.length });
      setLastMode(mode);
      setMessages((prev) => [...prev, { role: "buddy", text: reply, ts: Date.now() }]);
      // Transparency: tell the user when the offline companion took over
      if (mode === "local" && !loadAIConfig()) {
        setMessages((prev) => [
          ...prev,
          {
            role: "note",
            text: tr(
              "🌿 云端 AI 这会儿限流了，先由离线伙伴回复。AI 恢复后会自动把想说的话补发过来；下载本地 AI 可不限流",
              "🌿 The cloud AI is rate-limited right now, so the offline companion replied first. It will deliver the AI's answer automatically once the service recovers; download the local AI to skip the limit"
            ),
            ts: Date.now(),
          },
        ]);
        // Silent background retry: when the cloud rate-limit window resets,
        // deliver the real AI reply as a follow-up message.
        if (retryTimer.current) window.clearTimeout(retryTimer.current);
        if (!isLocalReady()) {
          const sentTs = userMsg.ts;
          retryTimer.current = window.setTimeout(async () => {
            try {
              const late = await getBuddyReply(messagesRef.current);
              if (late.mode !== "local" && lastSentTsRef.current === sentTs) {
                setMessages((prev) => [
                  ...prev,
                  {
                    role: "note",
                    text: tr("✨ 云端 AI 缓过来了，这是它想说的：", "✨ The cloud AI is back — here's what it wanted to say:"),
                    ts: Date.now(),
                  },
                  { role: "buddy", text: late.text, ts: Date.now() },
                ]);
                setLastMode("cloud");
              }
            } catch {
              // give up silently
            }
          }, 47000);
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "buddy", text: tr("哎呀，我走神了一下 🍃 再说一次好不好？", "Oops, I drifted off for a second 🍃 Could you say that again?"), ts: Date.now() },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} aria-label={tr("关闭", "Close")} />
      <div className="relative w-full max-w-[440px] h-[75vh] bg-cream-100 rounded-t-3xl flex flex-col animate-pop-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-sage-100">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-sage-100 flex items-center justify-center text-lg animate-breathe">
              🌿
            </span>
            <div>
              <p className="text-sm font-medium text-sage-800 leading-tight">{tr("ParkBuddy 自然伙伴", "ParkBuddy · nature companion")}</p>
              <p className="text-[10px] text-sage-400 leading-tight">{modeLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowSettings((v) => !v)}
              aria-label={tr("AI 设置", "AI settings")}
              className="p-1.5 text-sage-400"
            >
              <Settings2 className="w-4 h-4" />
            </button>
            <button onClick={onClose} aria-label={tr("关闭", "Close")} className="p-1.5 text-sage-400">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI settings panel */}
        {showSettings && (
          <div className="px-5 py-3 bg-cream-200/60 border-b border-sage-100 space-y-2">
            <p className="text-[11px] text-sage-500">
              {tr(
                "默认使用免费云端 AI（无需密钥）。如果想要更稳定的专属 AI，可以填入自己 OpenAI 兼容接口的密钥（如 DeepSeek / OpenAI），密钥只保存在本机。",
                "By default the free cloud AI is used (no key needed). For a steadier private AI, enter a key for your own OpenAI-compatible endpoint (e.g. DeepSeek / OpenAI) — the key is stored on this device only."
              )}
            </p>
            <input
              type="password"
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              placeholder={tr("API Key（如 DeepSeek / OpenAI）", "API Key (e.g. DeepSeek / OpenAI)")}
              className="w-full rounded-xl border border-sage-200 bg-white px-3 py-1.5 text-xs text-sage-700 focus:outline-none focus:border-sage-400"
            />
            <div className="flex gap-2">
              <input
                value={config.baseURL}
                onChange={(e) => setConfig({ ...config, baseURL: e.target.value })}
                placeholder="Base URL"
                className="flex-1 rounded-xl border border-sage-200 bg-white px-3 py-1.5 text-xs text-sage-700 focus:outline-none focus:border-sage-400"
              />
              <input
                value={config.model}
                onChange={(e) => setConfig({ ...config, model: e.target.value })}
                placeholder={tr("模型名", "Model name")}
                className="w-32 rounded-xl border border-sage-200 bg-white px-3 py-1.5 text-xs text-sage-700 focus:outline-none focus:border-sage-400"
              />
            </div>

            {/* Local in-browser model (free, unlimited, no key) */}
            <div className="rounded-xl border border-honey-300/70 bg-honey-200/30 p-2.5 space-y-2">
              <div className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-sage-600" />
                <p className="text-[11px] font-medium text-sage-700">
                  {tr("本地 AI 模型（免费 · 下载后无限对话）", "Local AI model (free · unlimited chats after download)")}
                </p>
              </div>
              {!hasWebGPU() ? (
                <p className="text-[10px] text-sage-400">
                  {tr(
                    "此浏览器不支持 WebGPU，无法使用本地模型（建议电脑版 Chrome / Edge）",
                    "This browser doesn't support WebGPU, so the local model can't run (desktop Chrome / Edge recommended)"
                  )}
                </p>
              ) : localReady ? (
                <div className="flex items-center justify-between">
                  <p className="text-[10px] text-sage-600">
                    {(() => {
                      const found = LOCAL_MODELS.find((m) => m.id === localId);
                      const label = found ? localModelLabel(found) : (localId ?? "");
                      return tr(
                        `✅ 已就绪（${label}），聊天将优先使用本地 AI`,
                        `✅ Ready (${label}) — chats will use the local AI first`
                      );
                    })()}
                  </p>
                  <button
                    onClick={async () => {
                      await removeLocalModel();
                      setLocalId(null);
                      setLocalPct(-1);
                      setLocalStatus("");
                      setReadyTick((t) => t + 1);
                      setMessages((prev) => [
                        ...prev,
                        {
                          role: "note",
                          text: tr("本地 AI 已删除，回到云端模式 🌿", "Local AI removed — back to cloud mode 🌿"),
                          ts: Date.now(),
                        },
                      ]);
                    }}
                    className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-white border border-sage-200 text-sage-500"
                  >
                    <Trash2 className="w-3 h-3" />
                    {tr("删除", "Delete")}
                  </button>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {localPct >= 0 && (
                    <div className="h-1.5 rounded-full bg-white overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sage-400 transition-all"
                        style={{ width: `${localPct}%` }}
                      />
                    </div>
                  )}
                  {localStatus && (
                    <p className="text-[10px] text-sage-400 truncate">{localStatus}</p>
                  )}
                  <div className="flex gap-2">
                    {LOCAL_MODELS.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => downloadLocal(m.id)}
                        disabled={localPct >= 0}
                        className="flex-1 text-[10px] px-2 py-1.5 rounded-full bg-white border border-honey-400/70 text-sage-700 shadow-card disabled:opacity-50"
                      >
                        {localModelLabel(m)}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-sage-400">
                    {tr(
                      "模型下载一次后保存在本机，聊天不再依赖网络，也不会限流",
                      "The model downloads once and stays on this device — chatting no longer needs the network and is never rate-limited"
                    )}
                  </p>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  saveAIConfig(config.apiKey ? config : null);
                  setShowSettings(false);
                  setMessages((prev) => [
                    ...prev,
                    {
                      role: "buddy",
                      text: config.apiKey
                        ? tr("好耶，我升级成你的专属 AI 啦 ✨ 有什么想问的尽管来～", "Yay, I've upgraded to your private AI ✨ Ask me anything~")
                        : tr("好，回到免费云端 AI 模式 🌿 一样随时陪你聊", "Okay, back to the free cloud AI 🌿 I'm here to chat anytime, as always"),
                      ts: Date.now(),
                    },
                  ]);
                }}
                className="btn-primary !py-1.5 text-xs flex-1"
              >
                {tr("保存", "Save")}
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="btn-ghost !py-1.5 text-xs text-sage-400"
              >
                {tr("收起", "Collapse")}
              </button>
            </div>
          </div>
        )}

        {/* One-tap local AI banner (hidden once downloaded or dismissed) */}
        {showLocalBanner && !showSettings && !localReady && hasWebGPU() && (
          <div className="mx-4 mt-2 rounded-xl border border-honey-300/70 bg-honey-200/40 px-3 py-2 flex items-center gap-2">
            {localPct >= 0 ? (
              <p className="text-[10px] text-sage-600 flex-1 truncate">
                {tr("正在下载本地 AI…", "Downloading local AI…")} {localPct}% {localStatus}
              </p>
            ) : (
              <p className="text-[10px] text-sage-600 flex-1">
                {tr(
                  "🌿 想不限流？下载本地 AI（约500MB，一次即可，之后免费无限畅聊）",
                  "🌿 Want no rate limits? Download the local AI (~500MB, once, then chat free & unlimited)"
                )}
              </p>
            )}
            {localPct < 0 && (
              <button
                onClick={() => downloadLocal(LOCAL_MODELS[0].id)}
                className="text-[10px] px-2.5 py-1 rounded-full bg-sage-500 text-white flex-shrink-0"
              >
                {tr("一键下载", "Download")}
              </button>
            )}
            <button
              onClick={() => setShowLocalBanner(false)}
              aria-label={tr("关闭提示", "Dismiss notice")}
              className="text-sage-400 flex-shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Messages */}
        <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
          {messages.map((m, i) =>
            m.role === "note" ? (
              <p key={i} className="text-center text-[10px] text-sage-400 px-6">
                {m.text}
              </p>
            ) : (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-sage-500 text-white rounded-br-md"
                      : "bg-white text-sage-700 shadow-card rounded-bl-md"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            )
          )}
          {sending && (
            <div className="flex justify-start">
              <div className="bg-white shadow-card rounded-2xl rounded-bl-md px-3 py-2 text-xs text-sage-400">
                {tr("正在想想…", "Thinking…")}
              </div>
            </div>
          )}
        </div>

        {/* Quick asks */}
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
          {QUICK_ASKS.map((q) => (
            <button
              key={q.zh}
              onClick={() => handleSend(tr(q.zh, q.en))}
              disabled={sending}
              className="flex-shrink-0 text-[11px] px-3 py-1.5 rounded-full bg-white border border-sage-200 text-sage-600 shadow-card active:scale-95 transition-transform disabled:opacity-50"
            >
              {tr(q.zh, q.en)}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 pb-5 pt-1 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend(input);
              }
            }}
            placeholder={tr("和自然伙伴说点什么…", "Say something to your nature companion…")}
            className="flex-1 rounded-full border border-sage-200 bg-white px-4 py-2.5 text-xs text-sage-700 placeholder:text-sage-300 focus:outline-none focus:border-sage-400"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={sending || !input.trim()}
            aria-label={tr("发送", "Send")}
            className="w-10 h-10 rounded-full bg-sage-500 text-white flex items-center justify-center flex-shrink-0 disabled:opacity-40 active:scale-95 transition-transform"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
