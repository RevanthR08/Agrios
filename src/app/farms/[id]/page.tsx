import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Droplets, Wheat, IndianRupee, Leaf } from "lucide-react";
import { FARMS, getFarm, actionsForFarm, CROP_ICONS } from "@/lib/mock-data";
import { formatINR, formatNumber, formatDate, daysUntil } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { StatusPill } from "@/components/ui/StatusPill";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { StatTile } from "@/components/ui/StatTile";
import { TodaysActions } from "@/components/dashboard/TodaysActions";
import { TrendArea } from "@/components/charts/TrendArea";
import { TwinJson } from "@/components/farm/TwinJson";

export function generateStaticParams() {
  return FARMS.map((f) => ({ id: f.farmId }));
}

export default async function FarmDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const farm = getFarm(id);
  if (!farm) notFound();

  const actions = actionsForFarm(farm.farmId);
  const harvestIn = daysUntil(farm.expectedHarvestDate);
  const ndviData = farm.ndviTrend.slice(-14).map((d) => ({ date: d.date, ndvi: Math.round(d.ndvi * 100) }));
  const profit = farm.expectedRevenue - farm.expectedCost;

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6 fade-up">
      <Link href="/map" className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
        <ArrowLeft size={14} /> Back to Farm Network
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-[var(--brand-50)] text-3xl">
            {CROP_ICONS[farm.crop] ?? <Leaf size={26} className="text-[var(--brand-600)]" />}
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">{farm.name}</h1>
              <StatusPill status={farm.status} live />
            </div>
            <div className="flex items-center gap-1.5 text-[12.5px] text-[var(--ink-secondary)] mt-1">
              <MapPin size={13} className="text-[var(--ink-muted)]" />
              {farm.location.district}, {farm.location.state} · {farm.farmId} · Owner: {farm.farmerName}
            </div>
          </div>
        </div>
        <ProgressRing value={farm.healthScore} sublabel="Health score" color="var(--brand-500)" size={80} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatTile icon={Leaf} label="Crop stage" value={farm.cropStage} delta={`${farm.cropStageProgress}% complete`} deltaTone="neutral" accent="var(--brand-500)" />
        <StatTile icon={Droplets} label="Soil moisture" value={`${farm.soil.moisture}%`} delta={`pH ${farm.soil.ph}`} deltaTone="neutral" accent="var(--seq-400)" />
        <StatTile icon={Wheat} label="Expected yield" value={`${(farm.expectedYieldKg / 1000).toFixed(1)}T`} delta={`in ${harvestIn}d`} deltaTone="neutral" accent="var(--cat-4)" />
        <StatTile icon={IndianRupee} label="Expected profit" value={formatINR(profit)} delta="vs baseline +25%" deltaTone="good" accent="var(--brand-600)" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Recommended Actions</CardTitle>
          </CardHeader>
          <CardBody>
            {actions.length ? (
              <TodaysActions actions={actions} />
            ) : (
              <p className="text-[13px] text-[var(--ink-muted)] py-6 text-center">No active recommendations — this farm is on track.</p>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Field Data</CardTitle>
          </CardHeader>
          <CardBody className="grid grid-cols-2 gap-y-3 gap-x-4 text-[13px]">
            <Field label="Area" value={`${farm.areaAcres} acres`} />
            <Field label="Soil type" value={farm.soil.type} />
            <Field label="Nitrogen" value={`${farm.soil.nitrogen} kg/ha`} />
            <Field label="Disease risk" value={`${farm.diseaseRisk}%`} />
            <Field label="Water need" value={`${formatNumber(farm.waterRequirementL)} L`} />
            <Field label="Temperature" value={`${farm.weather.temperature}°C`} />
            <Field label="Rain probability" value={`${farm.weather.rainProbability}%`} />
            <Field label="Harvest date" value={formatDate(farm.expectedHarvestDate)} />
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>NDVI Trend</CardTitle>
          </CardHeader>
          <CardBody className="pt-1">
            <TrendArea data={ndviData} dataKey="ndvi" color="var(--brand-500)" unit="%" domain={[0, 100]} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Soil Moisture Trend</CardTitle>
          </CardHeader>
          <CardBody className="pt-1">
            <TrendArea data={farm.soilMoistureTrend.map((d) => ({ date: d.date, moisture: Math.round(d.moisture) }))} dataKey="moisture" color="var(--seq-400)" unit="%" domain={[0, 100]} />
          </CardBody>
        </Card>
      </div>

      <TwinJson farm={farm} />
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] text-[var(--ink-muted)]">{label}</div>
      <div className="font-semibold text-[var(--ink-primary)] mt-0.5">{value}</div>
    </div>
  );
}
