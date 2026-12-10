// BuddyChat — bottom sheet chat with ParkBuddy (nature companion).
// Offline warm-reply engine by default; optional real AI via user-supplied
// OpenAI-compatible API key (stored locally, never leaves the device except
// to the configured endpoint).
import { useEffect, useRef, useState } from "react";
import { Send, X, Settings2 } from "lucide-react";
import {
  buddyGreeting,
  getBuddyReply,
  loadAIConfig,
  saveAIConfig,
  type AIConfig,
  type ChatMessage,
  type ReplyMode,
} from "@/lib/buddyChat";
import { useResearchStore } from "@/store/useResearchStore";

const QUICK_ASKS = ["我今天有点累", "给我一个自然小知识", "陪我说说话", "公园怎么逛更好玩"];

export default function BuddyChat({ onClose }: { onClose: () => void }) {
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

  const modeLabel = loadAIConfig()
    ? "专属 AI 模式（自定义接口）"
    : lastMode === "local"
      ? "离线伙伴模式（云端 AI 暂不可用）"
      : "云端 AI 模式 · 无需密钥";

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    const userMsg: ChatMessage = { role: "user", text: trimmed, ts: Date.now() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setSending(true);
    try {
      const { text: reply, mode } = await getBuddyReply(next);
      researchLog("ai_chat_message", { mode, length: trimmed.length });
      setLastMode(mode);
      // Transparency: if we fell back to the offline engine (cloud rate-limited)
      const finalText =
        mode === "local" && !loadAIConfig()
          ? `${reply}\n\n（云端 AI 这会儿限流了，先由离线伙伴回复；等几十秒再发，AI 会回来）`
          : reply;
      setMessages((prev) => [...prev, { role: "buddy", text: finalText, ts: Date.now() }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "buddy", text: "哎呀，我走神了一下 🍃 再说一次好不好？", ts: Date.now() },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} aria-label="关闭" />
      <div className="relative w-full max-w-[440px] h-[75vh] bg-cream-100 rounded-t-3xl flex flex-col animate-pop-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-sage-100">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-sage-100 flex items-center justify-center text-lg animate-breathe">
              🌿
            </span>
            <div>
              <p className="text-sm font-medium text-sage-800 leading-tight">ParkBuddy 自然伙伴</p>
              <p className="text-[10px] text-sage-400 leading-tight">{modeLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowSettings((v) => !v)}
              aria-label="AI 设置"
              className="p-1.5 text-sage-400"
            >
              <Settings2 className="w-4 h-4" />
            </button>
            <button onClick={onClose} aria-label="关闭" className="p-1.5 text-sage-400">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI settings panel */}
        {showSettings && (
          <div className="px-5 py-3 bg-cream-200/60 border-b border-sage-100 space-y-2">
            <p className="text-[11px] text-sage-500">
              默认使用免费云端 AI（无需密钥）。如果想要更稳定的专属 AI，可以填入自己 OpenAI
              兼容接口的密钥（如 DeepSeek / OpenAI），密钥只保存在本机。
            </p>
            <input
              type="password"
              value={config.apiKey}
              onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
              placeholder="API Key（如 DeepSeek / OpenAI）"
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
                placeholder="模型名"
                className="w-32 rounded-xl border border-sage-200 bg-white px-3 py-1.5 text-xs text-sage-700 focus:outline-none focus:border-sage-400"
              />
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
                        ? "好耶，我升级成你的专属 AI 啦 ✨ 有什么想问的尽管来～"
                        : "好，回到免费云端 AI 模式 🌿 一样随时陪你聊",
                      ts: Date.now(),
                    },
                  ]);
                }}
                className="btn-primary !py-1.5 text-xs flex-1"
              >
                保存
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="btn-ghost !py-1.5 text-xs text-sage-400"
              >
                收起
              </button>
            </div>
          </div>
        )}

        {/* Messages */}
        <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
          {messages.map((m, i) => (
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
          ))}
          {sending && (
            <div className="flex justify-start">
              <div className="bg-white shadow-card rounded-2xl rounded-bl-md px-3 py-2 text-xs text-sage-400">
                正在想想…
              </div>
            </div>
          )}
        </div>

        {/* Quick asks */}
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
          {QUICK_ASKS.map((q) => (
            <button
              key={q}
              onClick={() => handleSend(q)}
              disabled={sending}
              className="flex-shrink-0 text-[11px] px-3 py-1.5 rounded-full bg-white border border-sage-200 text-sage-600 shadow-card active:scale-95 transition-transform disabled:opacity-50"
            >
              {q}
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
            placeholder="和自然伙伴说点什么…"
            className="flex-1 rounded-full border border-sage-200 bg-white px-4 py-2.5 text-xs text-sage-700 placeholder:text-sage-300 focus:outline-none focus:border-sage-400"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={sending || !input.trim()}
            aria-label="发送"
            className="w-10 h-10 rounded-full bg-sage-500 text-white flex items-center justify-center flex-shrink-0 disabled:opacity-40 active:scale-95 transition-transform"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
