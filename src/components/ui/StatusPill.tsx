import { cn } from "@/lib/utils";
import type { FarmStatus } from "@/lib/types";

const STATUS_MAP: Record<FarmStatus, { label: string; fg: string; bg: string; dot: string }> = {
  healthy: { label: "Healthy", fg: "text-[var(--status-good)]", bg: "bg-[var(--status-good-bg)]", dot: "bg-[var(--status-good)]" },
  attention: { label: "Attention", fg: "text-[var(--status-warning)]", bg: "bg-[var(--status-warning-bg)]", dot: "bg-[var(--status-warning)]" },
  critical: { label: "Critical", fg: "text-[var(--status-critical)]", bg: "bg-[var(--status-critical-bg)]", dot: "bg-[var(--status-critical)]" },
};

export function StatusPill({ status, className, live = false }: { status: FarmStatus; className?: string; live?: boolean }) {
  const s = STATUS_MAP[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", s.bg, s.fg, className)}>
      <span className={cn("relative h-1.5 w-1.5 rounded-full", s.dot, live && "live-dot")} />
      {s.label}
    </span>
  );
}

export function PriorityPill({ priority }: { priority: "HIGH" | "MEDIUM" | "LOW" }) {
  const map = {
    HIGH: { fg: "text-[var(--status-critical)]", bg: "bg-[var(--status-critical-bg)]", label: "High" },
    MEDIUM: { fg: "text-[var(--status-warning)]", bg: "bg-[var(--status-warning-bg)]", label: "Medium" },
    LOW: { fg: "text-[var(--ink-secondary)]", bg: "bg-[var(--surface-sunken)]", label: "Low" },
  } as const;
  const s = map[priority];
  return <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide", s.bg, s.fg)}>{s.label}</span>;
}
