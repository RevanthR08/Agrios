import { Package, Truck, Warehouse, CheckCircle2 } from "lucide-react";
import { HARVEST_BATCHES, getFarm } from "@/lib/mock-data";
import { formatDate, formatNumber } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import type { HarvestBatch } from "@/lib/types";

const COLUMNS: { key: HarvestBatch["status"][]; label: string; color: string }[] = [
  { key: ["growing"], label: "Growing", color: "var(--brand-500)" },
  { key: ["harvested", "graded"], label: "Harvested & Graded", color: "var(--cat-4)" },
  { key: ["stored"], label: "In Storage", color: "var(--cat-1)" },
  { key: ["in-transit"], label: "In Transit", color: "var(--cat-5)" },
  { key: ["delivered"], label: "Delivered", color: "var(--status-good)" },
];

const GRADE_COLOR = { A: "var(--status-good)", B: "var(--status-warning)", C: "var(--status-critical)" };

export default function SupplyChainPage() {
  const totalKg = HARVEST_BATCHES.reduce((s, b) => s + b.quantityKg, 0);
  const inTransit = HARVEST_BATCHES.filter((b) => b.status === "in-transit").reduce((s, b) => s + b.quantityKg, 0);
  const stored = HARVEST_BATCHES.filter((b) => b.status === "stored").reduce((s, b) => s + b.quantityKg, 0);
  const delivered = HARVEST_BATCHES.filter((b) => b.status === "delivered").length;

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">Supply Chain</h1>
        <p className="text-[13px] text-[var(--ink-secondary)] mt-1">From field to buyer — harvest allocation, grading, storage and logistics in one flow.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile icon={Package} label="Total inventory" value={`${formatNumber(totalKg)} kg`} delta="Across 10 farms" deltaTone="neutral" accent="var(--brand-500)" />
        <StatTile icon={Warehouse} label="In cold storage" value={`${formatNumber(stored)} kg`} delta="2 warehouses" deltaTone="neutral" accent="var(--cat-1)" />
        <StatTile icon={Truck} label="In transit" value={`${formatNumber(inTransit)} kg`} delta="1 shipment" deltaTone="neutral" accent="var(--cat-5)" />
        <StatTile icon={CheckCircle2} label="Delivered" value={`${delivered}`} delta="This month" deltaTone="good" accent="var(--status-good)" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {COLUMNS.map((col) => {
          const batches = HARVEST_BATCHES.filter((b) => col.key.includes(b.status));
          return (
            <div key={col.label} className="space-y-2.5">
              <div className="flex items-center gap-2 px-1">
                <span className="h-2 w-2 rounded-full" style={{ background: col.color }} />
                <span className="text-[12.5px] font-semibold text-[var(--ink-primary)]">{col.label}</span>
                <span className="ml-auto text-[11px] text-[var(--ink-muted)] font-medium">{batches.length}</span>
              </div>
              <div className="space-y-2.5">
                {batches.map((b) => {
                  const farm = getFarm(b.farmId);
                  return (
                    <Card key={b.id} className="p-0">
                      <CardBody className="p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] font-semibold text-[var(--ink-primary)]">{b.crop}</span>
                          <span
                            className="text-[10.5px] font-bold rounded-full px-1.5 py-0.5"
                            style={{ background: `color-mix(in srgb, ${GRADE_COLOR[b.grade]} 16%, white)`, color: GRADE_COLOR[b.grade] }}
                          >
                            Grade {b.grade}
                          </span>
                        </div>
                        <div className="text-[12px] text-[var(--ink-secondary)] mt-1">{formatNumber(b.quantityKg)} kg</div>
                        <div className="text-[11px] text-[var(--ink-muted)] mt-1 truncate">{farm?.name}</div>
                        <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{formatDate(b.harvestDate)}</div>
                        {b.destination && <div className="text-[11px] text-[var(--brand-600)] font-medium mt-1.5 truncate">→ {b.destination}</div>}
                      </CardBody>
                    </Card>
                  );
                })}
                {batches.length === 0 && (
                  <div className="rounded-[var(--radius-sm)] border border-dashed border-[var(--border-hairline)] p-4 text-center text-[11.5px] text-[var(--ink-muted)]">
                    Nothing here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
