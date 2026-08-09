import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function StatTile({
  icon: Icon,
  label,
  value,
  delta,
  deltaTone = "neutral",
  accent = "var(--brand-500)",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "good" | "bad" | "neutral";
  accent?: string;
}) {
  const toneClass =
    deltaTone === "good"
      ? "text-[var(--status-good)]"
      : deltaTone === "bad"
      ? "text-[var(--status-critical)]"
      : "text-[var(--ink-muted)]";

  return (
    <div
      className="fade-up rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)]"
    >
      <div className="flex items-center justify-between">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-[10px]"
          style={{ background: `color-mix(in srgb, ${accent} 14%, white)`, color: accent }}
        >
          <Icon size={18} strokeWidth={2.2} />
        </span>
        {delta && <span className={cn("text-xs font-semibold", toneClass)}>{delta}</span>}
      </div>
      <div className="mt-3 text-2xl font-bold tracking-tight text-[var(--ink-primary)]">{value}</div>
      <div className="text-xs text-[var(--ink-muted)] mt-0.5">{label}</div>
    </div>
  );
}
