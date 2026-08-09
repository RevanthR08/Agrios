import Link from "next/link";
import { FARMS, NETWORK_STATS, CROP_ICONS } from "@/lib/mock-data";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import { FarmScatterMap } from "@/components/map/FarmScatterMap";
import { ArrowUpRight, Sprout } from "lucide-react";

export default function MapPage() {
  const byState = FARMS.reduce<Record<string, typeof FARMS>>((acc, f) => {
    acc[f.location.state] = acc[f.location.state] || [];
    acc[f.location.state].push(f);
    return acc;
  }, {});

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">Farm Network</h1>
        <p className="text-[13px] text-[var(--ink-secondary)] mt-1">Every registered farm as a live object in the digital twin — click a farm to open it.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <MiniStat label="Total farms" value={NETWORK_STATS.totalFarms} color="var(--ink-primary)" />
        <MiniStat label="Total acres" value={NETWORK_STATS.totalAcres} color="var(--ink-primary)" />
        <MiniStat label="Healthy" value={NETWORK_STATS.healthy} color="var(--status-good)" />
        <MiniStat label="Attention" value={NETWORK_STATS.attention} color="var(--status-warning)" />
        <MiniStat label="Critical" value={NETWORK_STATS.critical} color="var(--status-critical)" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Network Map</CardTitle>
          <span className="text-[11.5px] text-[var(--ink-muted)]">Tamil Nadu · Karnataka · Andhra Pradesh</span>
        </CardHeader>
        <CardBody className="pt-2">
          <FarmScatterMap farms={FARMS} />
        </CardBody>
      </Card>

      {Object.entries(byState).map(([state, farms]) => (
        <Card key={state}>
          <CardHeader>
            <CardTitle>{state}</CardTitle>
            <span className="text-[11.5px] text-[var(--ink-muted)]">{farms.length} farms</span>
          </CardHeader>
          <CardBody className="pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {farms.map((f) => (
                <Link
                  key={f.farmId}
                  href={`/farms/${f.farmId}`}
                  className="group flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] p-3.5 hover:border-[var(--brand-300)] hover:shadow-[var(--shadow-sm)] transition-all"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--brand-50)] text-lg">
                    {CROP_ICONS[f.crop] ?? <Sprout size={18} className="text-[var(--brand-600)]" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold text-[var(--ink-primary)] truncate">{f.name}</span>
                      <ArrowUpRight size={14} className="text-[var(--ink-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                    <div className="text-[11.5px] text-[var(--ink-muted)] mt-0.5">{f.location.district} · {f.areaAcres} ac · {f.farmerName}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <StatusPill status={f.status} />
                      <span className="text-[11.5px] font-medium text-[var(--ink-secondary)]">{f.healthScore}% health</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--surface)] p-4">
      <div className="text-2xl font-bold tracking-tight" style={{ color }}>
        {value}
      </div>
      <div className="text-[11.5px] text-[var(--ink-muted)] mt-0.5">{label}</div>
    </div>
  );
}
