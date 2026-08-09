"use client";

import { useState } from "react";
import { ChevronDown, Code2 } from "lucide-react";
import type { FarmTwin } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export function TwinJson({ farm }: { farm: FarmTwin }) {
  const [open, setOpen] = useState(false);

  const compact = {
    farm_id: farm.farmId,
    farmer_id: farm.farmerId,
    location: { lat: farm.location.lat, lng: farm.location.lng },
    area_acres: farm.areaAcres,
    crop: farm.crop,
    crop_stage: farm.cropStage,
    soil: farm.soil,
    weather: { temperature: farm.weather.temperature, rain_probability: farm.weather.rainProbability },
    health_score: farm.healthScore,
    disease_risk: farm.diseaseRisk,
    water_requirement: farm.waterRequirementL,
    expected_yield_kg: farm.expectedYieldKg,
    expected_harvest_date: farm.expectedHarvestDate,
  };

  return (
    <Card>
      <CardHeader className="cursor-pointer select-none" onClick={() => setOpen((v) => !v)}>
        <div className="flex items-center gap-2">
          <Code2 size={16} className="text-[var(--ink-muted)]" />
          <CardTitle>Digital Twin Object</CardTitle>
        </div>
        <ChevronDown size={16} className={cn("text-[var(--ink-muted)] transition-transform", open && "rotate-180")} />
      </CardHeader>
      {open && (
        <CardBody className="pt-3">
          <p className="text-[11.5px] text-[var(--ink-muted)] mb-2">
            Every module — irrigation, market, supply chain — reads and writes to this single object.
          </p>
          <pre className="overflow-x-auto rounded-[10px] bg-[#0f1a14] text-[#c8e6c9] text-[12px] leading-relaxed p-4">
            {JSON.stringify(compact, null, 2)}
          </pre>
        </CardBody>
      )}
    </Card>
  );
}
