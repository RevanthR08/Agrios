"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, Search, TrendingUp, Bug, Wheat, Wallet, Check } from "lucide-react";
import type { DecisionAction, ActionType } from "@/lib/types";
import { PriorityPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/utils";

const TYPE_ICON: Record<ActionType, typeof Droplets> = {
  IRRIGATION: Droplets,
  CROP_INSPECTION: Search,
  MARKET: TrendingUp,
  PEST: Bug,
  HARVEST: Wheat,
  FINANCE: Wallet,
};

const TYPE_COLOR: Record<ActionType, string> = {
  IRRIGATION: "var(--seq-400)",
  CROP_INSPECTION: "var(--cat-4)",
  MARKET: "var(--brand-500)",
  PEST: "var(--status-critical)",
  HARVEST: "var(--cat-5)",
  FINANCE: "var(--cat-2)",
};

export function TodaysActions({ actions }: { actions: DecisionAction[] }) {
  const [done, setDone] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-2.5">
      <AnimatePresence initial={false}>
        {actions.map((a, i) => {
          const Icon = TYPE_ICON[a.type];
          const color = TYPE_COLOR[a.type];
          const isDone = done[a.id];
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className={cn(
                "flex items-start gap-3 rounded-[var(--radius-sm)] border p-3.5 transition-colors",
                isDone ? "border-[var(--border-hairline)] bg-[var(--surface-sunken)]" : "border-[var(--border-hairline)] bg-white hover:border-[var(--brand-300)]"
              )}
            >
              <span
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                style={{ background: `color-mix(in srgb, ${color} 14%, white)`, color }}
              >
                <Icon size={16} strokeWidth={2.2} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={cn("text-[13.5px] font-semibold text-[var(--ink-primary)]", isDone && "line-through text-[var(--ink-muted)]")}>
                    {a.action}
                  </span>
                  <PriorityPill priority={a.priority} />
                </div>
                <p className="text-[12.5px] text-[var(--ink-secondary)] mt-0.5 leading-snug">{a.reason}</p>
                {a.metricLabel && (
                  <div className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-semibold" style={{ color }}>
                    {a.metricLabel}: {a.metricValue}
                  </div>
                )}
              </div>
              <button
                onClick={() => setDone((d) => ({ ...d, [a.id]: !d[a.id] }))}
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isDone ? "border-[var(--brand-500)] bg-[var(--brand-500)] text-white" : "border-[var(--border-strong)] text-transparent hover:border-[var(--brand-400)]"
                )}
                aria-label="Mark done"
              >
                <Check size={13} strokeWidth={3} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
