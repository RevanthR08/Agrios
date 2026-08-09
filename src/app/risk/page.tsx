import { CloudRain, Bug, Wallet, TrendingDown, ShieldAlert } from "lucide-react";
import { RISKS } from "@/lib/mock-data";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import { cn } from "@/lib/utils";
import type { RiskItem } from "@/lib/types";

const CATEGORY_ICON: Record<RiskItem["category"], typeof CloudRain> = {
  Climate: CloudRain,
  Disease: Bug,
  Financial: Wallet,
  Market: TrendingDown,
};

const LEVEL_STYLE: Record<RiskItem["level"], { fg: string; bg: string; label: string }> = {
  high: { fg: "var(--status-critical)", bg: "var(--status-critical-bg)", label: "High" },
  moderate: { fg: "var(--status-warning)", bg: "var(--status-warning-bg)", label: "Moderate" },
  low: { fg: "var(--status-good)", bg: "var(--status-good-bg)", label: "Low" },
};

export default function RiskPage() {
  const high = RISKS.filter((r) => r.level === "high").length;
  const moderate = RISKS.filter((r) => r.level === "moderate").length;

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">Risk Engine</h1>
        <p className="text-[13px] text-[var(--ink-secondary)] mt-1">Climate, disease, financial and market risk — modeled across the network before it becomes a loss.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile icon={ShieldAlert} label="Active risk flags" value={`${RISKS.length}`} delta="Across network" deltaTone="neutral" accent="var(--ink-primary)" />
        <StatTile icon={ShieldAlert} label="High severity" value={`${high}`} delta="Needs action" deltaTone="bad" accent="var(--status-critical)" />
        <StatTile icon={ShieldAlert} label="Moderate severity" value={`${moderate}`} delta="Monitor" deltaTone="neutral" accent="var(--status-warning)" />
        <StatTile icon={ShieldAlert} label="Farms covered" value="10 / 10" delta="Full coverage" deltaTone="good" accent="var(--brand-500)" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Risk Register</CardTitle>
        </CardHeader>
        <CardBody className="pt-2 space-y-3">
          {RISKS.map((r) => {
            const Icon = CATEGORY_ICON[r.category];
            const style = LEVEL_STYLE[r.level];
            return (
              <div key={r.id} className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px]" style={{ background: `color-mix(in srgb, ${style.fg} 14%, white)`, color: style.fg }}>
                  <Icon size={17} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[13.5px] font-semibold text-[var(--ink-primary)]">{r.title}</span>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10.5px] font-bold")} style={{ background: style.bg, color: style.fg }}>
                      {style.label}
                    </span>
                    <span className="text-[10.5px] text-[var(--ink-muted)] font-medium">{r.category}</span>
                  </div>
                  <p className="text-[12.5px] text-[var(--ink-secondary)] mt-1 leading-snug">{r.description}</p>
                </div>
                <div className="w-full sm:w-32 shrink-0">
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[var(--ink-muted)]">Probability</span>
                    <span className="font-semibold" style={{ color: style.fg }}>{r.probability}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--surface-sunken)] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${r.probability}%`, background: style.fg }} />
                  </div>
                </div>
              </div>
            );
          })}
        </CardBody>
      </Card>
    </div>
  );
}
