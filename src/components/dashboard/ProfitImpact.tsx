"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { formatINR } from "@/lib/utils";

export function ProfitImpact({ withAgrios, withoutAgrios }: { withAgrios: number; withoutAgrios: number }) {
  const upliftPct = Math.round(((withAgrios - withoutAgrios) / withoutAgrios) * 1000) / 10;
  const max = withAgrios * 1.05;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[12px] text-[var(--ink-muted)] font-medium">Projected profit this season</div>
          <div className="text-[26px] font-bold text-[var(--ink-primary)] tracking-tight mt-0.5">{formatINR(withAgrios)}</div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-[var(--status-good-bg)] px-2.5 py-1 text-[12.5px] font-bold text-[var(--status-good)]">
          <TrendingUp size={13} strokeWidth={2.5} />+{upliftPct}%
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <div>
          <div className="flex justify-between text-[11.5px] mb-1">
            <span className="text-[var(--ink-muted)]">Without AGRIOS</span>
            <span className="font-semibold text-[var(--ink-secondary)]">{formatINR(withoutAgrios)}</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--surface-sunken)] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(withoutAgrios / max) * 100}%` }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="h-full rounded-full bg-[var(--ink-muted)]"
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[11.5px] mb-1">
            <span className="text-[var(--brand-700)] font-medium">With AGRIOS</span>
            <span className="font-bold text-[var(--brand-700)]">{formatINR(withAgrios)}</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--surface-sunken)] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(withAgrios / max) * 100}%` }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
              className="h-full rounded-full bg-gradient-to-r from-[var(--brand-400)] to-[var(--brand-600)]"
            />
          </div>
        </div>
      </div>

      <p className="mt-4 text-[11.5px] text-[var(--ink-muted)] leading-snug">
        Baseline modeled from district yield &amp; price averages without AI-guided irrigation, disease alerts, or buyer matching.
      </p>
    </div>
  );
}
