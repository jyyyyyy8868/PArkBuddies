// Language toggle pill — shows the language you can switch TO.
// Also available everywhere via the L keyboard shortcut.
import { Languages } from "lucide-react";
import { useLangStore } from "@/store/useLangStore";
import { cn } from "@/lib/utils";

export default function LangToggle({ className }: { className?: string }) {
  const lang = useLangStore((s) => s.lang);
  const toggle = useLangStore((s) => s.toggle);
  return (
    <button
      onClick={toggle}
      aria-label={lang === "zh" ? "Switch to English" : "切换为中文"}
      title={lang === "zh" ? "Switch to English (press L)" : "切换为中文（按 L 键）"}
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-white/80 backdrop-blur px-2.5 py-1 text-xs font-medium text-sage-700 shadow-card active:scale-95 transition-transform",
        className
      )}
    >
      <Languages className="w-3.5 h-3.5" />
      <span>{lang === "zh" ? "EN" : "中文"}</span>
    </button>
  );
}
