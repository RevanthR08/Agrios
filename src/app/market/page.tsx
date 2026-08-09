import { TrendingUp, TrendingDown, Minus, BadgeCheck, MapPin } from "lucide-react";
import { CROPS, BUYERS, CROP_ICONS } from "@/lib/mock-data";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { PriceChart } from "@/components/charts/PriceChart";
import { cn } from "@/lib/utils";

const DEMAND_ICON = { rising: TrendingUp, stable: Minus, falling: TrendingDown } as const;
const DEMAND_COLOR = { rising: "var(--status-good)", stable: "var(--ink-muted)", falling: "var(--status-critical)" } as const;

export default function MarketPage() {
  const tomato = CROPS.find((c) => c.id === "tomato")!;
  const tomatoBuyers = [...BUYERS.filter((b) => b.crop === "tomato")].sort((a, b) => b.matchScore - a.matchScore);

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">Market AI</h1>
        <p className="text-[13px] text-[var(--ink-secondary)] mt-1">Price forecasts, demand signals and buyer matching — powered by regional mandi data.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
        {CROPS.map((c) => {
          const Icon = DEMAND_ICON[c.demandTrend];
          const color = DEMAND_COLOR[c.demandTrend];
          return (
            <Card key={c.id} className={c.id === "tomato" ? "border-[var(--brand-300)] ring-1 ring-[var(--brand-200)]" : undefined}>
              <CardBody className="p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-lg">{CROP_ICONS[c.id]}</span>
                  <span className="flex items-center gap-0.5 text-[11px] font-semibold" style={{ color }}>
                    <Icon size={12} /> {c.change7d > 0 ? "+" : ""}{c.change7d}%
                  </span>
                </div>
                <div className="text-[15px] font-bold text-[var(--ink-primary)] mt-2">₹{c.currentPrice}/{c.unit}</div>
                <div className="text-[11px] text-[var(--ink-muted)]">{c.name}</div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Tomato — Price History &amp; 10-Day Forecast</CardTitle>
            <p className="text-[12px] text-[var(--ink-muted)] mt-0.5">Coimbatore mandi · AI demand-supply model</p>
          </div>
          <span className="rounded-full bg-[var(--status-good-bg)] text-[var(--status-good)] text-[11.5px] font-bold px-2.5 py-1">
            Demand rising +9%
          </span>
        </CardHeader>
        <CardBody className="pt-1">
          <PriceChart history={tomato.history} forecast={tomato.forecast} />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Buyer Matches for Tomato</CardTitle>
          <span className="text-[11.5px] text-[var(--ink-muted)]">Ranked by AI match score</span>
        </CardHeader>
        <CardBody className="pt-2 space-y-2.5">
          {tomatoBuyers.map((b) => (
            <div key={b.id} className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] p-3.5 hover:border-[var(--brand-300)] transition-colors">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-50)] text-[var(--brand-700)] font-bold text-[13px]">
                  {b.matchScore}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13.5px] font-semibold text-[var(--ink-primary)] truncate">{b.name}</span>
                    {b.verified && <BadgeCheck size={14} className="text-[var(--brand-500)] shrink-0" />}
                  </div>
                  <div className="flex items-center gap-1 text-[11.5px] text-[var(--ink-muted)]">
                    <MapPin size={11} /> {b.location} · {b.distanceKm} km · {b.type}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-5 sm:gap-8 pl-12 sm:pl-0">
                <div>
                  <div className="text-[10.5px] text-[var(--ink-muted)]">Offer</div>
                  <div className="text-[14px] font-bold text-[var(--brand-700)]">₹{b.offerPrice}/kg</div>
                </div>
                <div>
                  <div className="text-[10.5px] text-[var(--ink-muted)]">Demand</div>
                  <div className="text-[13px] font-semibold text-[var(--ink-primary)]">{b.demandKg.toLocaleString("en-IN")} kg</div>
                </div>
                <button className="rounded-full bg-[var(--brand-600)] text-white text-[12px] font-semibold px-4 py-2 hover:bg-[var(--brand-700)] transition-colors shrink-0">
                  Contact
                </button>
              </div>
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}
