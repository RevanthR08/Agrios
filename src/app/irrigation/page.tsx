import { Droplets, Gauge, CalendarClock, Cpu, ArrowRight, CheckCircle2, XCircle, Clock } from "lucide-react";
import { FEATURED_FARM, IRRIGATION_EVENTS, FARMS } from "@/lib/mock-data";
import { formatNumber, formatDate } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import { TrendArea } from "@/components/charts/TrendArea";
import { cn } from "@/lib/utils";

const STATUS_ICON = {
  completed: CheckCircle2,
  scheduled: Clock,
  skipped: XCircle,
} as const;

const STATUS_COLOR = {
  completed: "var(--status-good)",
  scheduled: "var(--seq-400)",
  skipped: "var(--ink-muted)",
} as const;

export default function IrrigationPage() {
  const farm = FEATURED_FARM;
  const events = IRRIGATION_EVENTS.filter((e) => e.farmId === farm.farmId);
  const totalUsed = events.filter((e) => e.status === "completed").reduce((s, e) => s + e.volumeL, 0);

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">Irrigation</h1>
        <p className="text-[13px] text-[var(--ink-secondary)] mt-1">AI-scheduled watering that reads soil moisture, weather and crop stage before every drop.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile icon={Droplets} label="Used this month" value={`${formatNumber(totalUsed)} L`} delta="On target" deltaTone="good" accent="var(--seq-400)" />
        <StatTile icon={Gauge} label="Current soil moisture" value={`${farm.soil.moisture}%`} delta="Adequate" deltaTone="good" accent="var(--brand-500)" />
        <StatTile icon={CalendarClock} label="Next scheduled" value="Aug 11, 6 AM" delta="1,900 L planned" deltaTone="neutral" accent="var(--cat-4)" />
        <StatTile icon={Cpu} label="Active IoT devices" value="6 / 6" delta="All online" deltaTone="good" accent="var(--cat-5)" />
      </div>

      {/* AI reasoning chain */}
      <Card>
        <CardHeader>
          <CardTitle>Why AGRIOS delayed today&apos;s irrigation</CardTitle>
        </CardHeader>
        <CardBody className="pt-2">
          <div className="flex flex-col lg:flex-row items-stretch gap-2">
            {[
              { label: "Satellite", value: "NDVI ↓ 6%", tone: "var(--status-warning)" },
              { label: "Weather API", value: "Rain 72% next 12h", tone: "var(--seq-400)" },
              { label: "Soil sensor", value: "Moisture 31%", tone: "var(--brand-500)" },
              { label: "Forecast", value: "No heat stress", tone: "var(--brand-500)" },
            ].map((s, i, arr) => (
              <div key={s.label} className="flex items-center gap-2 flex-1">
                <div className="flex-1 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] p-3 bg-[var(--surface-sunken)]">
                  <div className="text-[10.5px] uppercase tracking-wide text-[var(--ink-muted)] font-semibold">{s.label}</div>
                  <div className="text-[13px] font-bold mt-0.5" style={{ color: s.tone }}>{s.value}</div>
                </div>
                {i < arr.length - 1 && <ArrowRight size={16} className="text-[var(--ink-muted)] shrink-0 hidden lg:block" />}
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <ArrowRight size={16} className="text-[var(--ink-muted)] hidden lg:block rotate-90 lg:rotate-0" />
          </div>
          <div className="mt-1 rounded-[var(--radius-sm)] border border-[var(--brand-200)] bg-[var(--brand-50)] p-4">
            <div className="text-[10.5px] uppercase tracking-wide text-[var(--brand-700)] font-semibold">Decision Engine output</div>
            <div className="text-[14px] font-bold text-[var(--brand-800)] mt-1">
              Delay irrigation 18 hours — recheck soil moisture tomorrow 6 AM.
            </div>
            <div className="text-[12px] text-[var(--brand-700)] mt-1">Estimated water saved: 900 L · Confidence: 91%</div>
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Soil Moisture (14 days)</CardTitle>
          </CardHeader>
          <CardBody className="pt-1">
            <TrendArea data={farm.soilMoistureTrend.map((d) => ({ date: d.date, moisture: Math.round(d.moisture) }))} dataKey="moisture" color="var(--seq-400)" unit="%" domain={[0, 100]} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Irrigation Timeline</CardTitle>
          </CardHeader>
          <CardBody className="pt-2 space-y-1">
            {events.map((e) => {
              const Icon = STATUS_ICON[e.status];
              const color = STATUS_COLOR[e.status];
              return (
                <div key={e.id} className="flex items-center gap-3 py-2 border-b border-[var(--border-hairline)] last:border-0">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full shrink-0" style={{ background: `color-mix(in srgb, ${color} 14%, white)`, color }}>
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-[var(--ink-primary)]">
                      {e.status === "skipped" ? "Skipped" : `${formatNumber(e.volumeL)} L`} · {e.method}
                    </div>
                    <div className="text-[11.5px] text-[var(--ink-muted)]">{e.triggeredBy}</div>
                  </div>
                  <span className={cn("text-[11.5px] font-medium shrink-0", "text-[var(--ink-secondary)]")}>{formatDate(e.date)}</span>
                </div>
              );
            })}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Water Requirement by Farm</CardTitle>
        </CardHeader>
        <CardBody className="pt-2 space-y-3">
          {FARMS.map((f) => {
            const pct = Math.round((f.waterRequirementL / 8000) * 100);
            return (
              <div key={f.farmId} className="flex items-center gap-3">
                <span className="w-40 shrink-0 text-[12.5px] font-medium text-[var(--ink-primary)] truncate">{f.name}</span>
                <div className="flex-1 h-2 rounded-full bg-[var(--surface-sunken)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--seq-400)]" style={{ width: `${Math.min(100, pct)}%` }} />
                </div>
                <span className="w-20 shrink-0 text-right text-[12px] text-[var(--ink-secondary)] font-semibold">{formatNumber(f.waterRequirementL)} L</span>
              </div>
            );
          })}
        </CardBody>
      </Card>
    </div>
  );
}
