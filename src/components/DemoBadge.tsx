// Demo mode badge component
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTr } from "@/i18n";

interface DemoBadgeProps {
  className?: string;
  label?: string;
}

export default function DemoBadge({ className, label }: DemoBadgeProps) {
  const tr = useTr();
  return (
    <span className={cn("demo-badge", className)}>
      <Sparkles className="w-3 h-3" />
      {label ?? tr("演示数据", "Demo data")}
    </span>
  );
}
