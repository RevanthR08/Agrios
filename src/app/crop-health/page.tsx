import Link from "next/link";
import { AlertTriangle, Bug, Leaf, ArrowUpRight } from "lucide-react";
import { FARMS, CROP_ICONS } from "@/lib/mock-data";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { StatTile } from "@/components/ui/StatTile";
import { TrendArea } from "@/components/charts/TrendArea";

export default function CropHealthPage() {
  const sorted = [...FARMS].sort((a, b) => b.diseaseRisk - a.diseaseRisk);
  const worst = sorted[0];
  const avgHealth = Math.round(FARMS.reduce((s, f) => s + f.healthScore, 0) / FARMS.length);
  const avgRisk = Math.round(FARMS.reduce((s, f) => s + f.diseaseRisk, 0) / FARMS.length);
  const atRisk = FARMS.filter((f) => f.diseaseRisk > 30).length;
  const ndviData = worst.ndviTrend.slice(-14).map((d) => ({ date: d.date, ndvi: Math.round(d.ndvi * 100) }));

  const riskFactors = [
    { label: "Fungal / leaf-spot", pct: Math.round(worst.diseaseRisk * 0.5) },
    { label: "Pest pressure", pct: Math.round(worst.diseaseRisk * 0.32) },
    { label: "Nutrient stress", pct: Math.round(worst.diseaseRisk * 0.18) },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">Crop Health</h1>
        <p className="text-[13px] text-[var(--ink-secondary)] mt-1">NDVI, disease risk and vegetation vigor across every farm — updated from satellite passes every 5 days.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile icon={Leaf} label="Network avg. health" value={`${avgHealth}%`} delta="+2 this week" deltaTone="good" accent="var(--brand-500)" />
        <StatTile icon={Bug} label="Network avg. disease risk" value={`${avgRisk}%`} delta="Stable" deltaTone="neutral" accent="var(--status-serious)" />
        <StatTile icon={AlertTriangle} label="Farms needing attention" value={`${atRisk}`} delta="of 10 farms" deltaTone="neutral" accent="var(--status-warning)" />
        <StatTile icon={Leaf} label="Avg. NDVI" value="0.68" delta="-2% vs last cycle" deltaTone="bad" accent="var(--seq-400)" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Highest Risk Farm — {worst.name}</CardTitle>
              <p className="text-[12px] text-[var(--ink-muted)] mt-0.5">{worst.location.district}, {worst.location.state}</p>
            </div>
            <Link href={`/farms/${worst.farmId}`} className="flex items-center gap-1 text-[12.5px] font-semibold text-[var(--brand-600)] hover:text-[var(--brand-700)]">
              Open twin <ArrowUpRight size={14} />
            </Link>
          </CardHeader>
          <CardBody className="pt-2">
            <TrendArea data={ndviData} dataKey="ndvi" color="var(--status-serious)" unit="%" domain={[0, 100]} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Disease Risk Breakdown</CardTitle>
          </CardHeader>
          <CardBody className="flex flex-col items-center gap-4">
            <ProgressRing value={worst.diseaseRisk} sublabel="Overall risk" color="var(--status-serious)" size={100} />
            <div className="w-full space-y-3">
              {riskFactors.map((r) => (
                <div key={r.label}>
                  <div className="flex justify-between text-[11.5px] mb-1">
                    <span className="text-[var(--ink-secondary)]">{r.label}</span>
                    <span className="font-semibold text-[var(--ink-primary)]">{r.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--surface-sunken)] overflow-hidden">
                    <div className="h-full rounded-full bg-[var(--status-serious)]" style={{ width: `${r.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Farms — Health Leaderboard</CardTitle>
        </CardHeader>
        <CardBody className="pt-2">
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] min-w-[640px]">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wide text-[var(--ink-muted)] border-b border-[var(--border-hairline)]">
                  <th className="py-2 font-medium">Farm</th>
                  <th className="py-2 font-medium">Crop</th>
                  <th className="py-2 font-medium">Health</th>
                  <th className="py-2 font-medium">Disease risk</th>
                  <th className="py-2 font-medium">Status</th>
                  <th className="py-2 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((f) => (
                  <tr key={f.farmId} className="border-b border-[var(--border-hairline)] last:border-0 hover:bg-[var(--surface-sunken)] transition-colors">
                    <td className="py-2.5">
                      <div className="font-semibold text-[var(--ink-primary)]">{f.name}</div>
                      <div className="text-[11px] text-[var(--ink-muted)]">{f.location.district}</div>
                    </td>
                    <td className="py-2.5">
                      <span className="inline-flex items-center gap-1.5">{CROP_ICONS[f.crop]} <span className="capitalize">{f.crop}</span></span>
                    </td>
                    <td className="py-2.5 font-semibold">{f.healthScore}%</td>
                    <td className="py-2.5">
                      <span className={f.diseaseRisk > 40 ? "text-[var(--status-critical)] font-semibold" : f.diseaseRisk > 20 ? "text-[var(--status-warning)] font-semibold" : "text-[var(--status-good)] font-semibold"}>
                        {f.diseaseRisk}%
                      </span>
                    </td>
                    <td className="py-2.5">
                      <StatusPill status={f.status} />
                    </td>
                    <td className="py-2.5 text-right">
                      <Link href={`/farms/${f.farmId}`} className="text-[var(--brand-600)] hover:text-[var(--brand-700)]">
                        <ArrowUpRight size={15} className="inline" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
