"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { FarmTwin } from "@/lib/types";
import { CROP_ICONS } from "@/lib/mock-data";

const STATUS_COLOR: Record<string, string> = {
  healthy: "var(--status-good)",
  attention: "var(--status-warning)",
  critical: "var(--status-critical)",
};

export function FarmScatterMap({ farms }: { farms: FarmTwin[] }) {
  const [hovered, setHovered] = useState<string | null>(null);

  const bounds = useMemo(() => {
    const lats = farms.map((f) => f.location.lat);
    const lngs = farms.map((f) => f.location.lng);
    const pad = 0.6;
    return {
      minLat: Math.min(...lats) - pad,
      maxLat: Math.max(...lats) + pad,
      minLng: Math.min(...lngs) - pad,
      maxLng: Math.max(...lngs) + pad,
    };
  }, [farms]);

  const project = (lat: number, lng: number) => {
    const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const y = 100 - ((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 100;
    return { x, y };
  };

  const hoveredFarm = farms.find((f) => f.farmId === hovered);

  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-[var(--radius-md)] overflow-hidden border border-[var(--border-hairline)]"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #eef8ee 0%, #f4f7f0 45%, #eef2ea 100%)",
      }}
    >
      {/* faint grid to suggest a map */}
      <svg className="absolute inset-0 w-full h-full opacity-40" preserveAspectRatio="none">
        <defs>
          <pattern id="mapgrid" width="6%" height="8%" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 0 100 M 0 0 L 100 0" stroke="#c9d6c2" strokeWidth="1" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mapgrid)" />
      </svg>

      {farms.map((f) => {
        const { x, y } = project(f.location.lat, f.location.lng);
        const isHovered = hovered === f.farmId;
        return (
          <Link
            key={f.farmId}
            href={`/farms/${f.farmId}`}
            onMouseEnter={() => setHovered(f.farmId)}
            onMouseLeave={() => setHovered(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${x}%`, top: `${y}%`, zIndex: isHovered ? 20 : 10 }}
          >
            <span
              className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-125"
              style={{ background: STATUS_COLOR[f.status] }}
            >
              {f.status === "critical" && (
                <span className="absolute inset-0 rounded-full live-dot" style={{ color: STATUS_COLOR[f.status] }} />
              )}
            </span>
            {isHovered && (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-6 w-48 rounded-[10px] border border-[var(--border-hairline)] bg-white p-2.5 shadow-[var(--shadow-lg)] text-left">
                <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--ink-primary)]">
                  <span>{CROP_ICONS[f.crop]}</span> {f.name}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{f.location.district}, {f.location.state}</div>
                <div className="flex items-center justify-between mt-1.5 text-[11px]">
                  <span style={{ color: STATUS_COLOR[f.status] }} className="font-semibold capitalize">{f.status}</span>
                  <span className="text-[var(--ink-secondary)] font-medium">{f.healthScore}% health</span>
                </div>
              </div>
            )}
          </Link>
        );
      })}

      <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-[11px] font-medium text-[var(--ink-secondary)] shadow-[var(--shadow-sm)]">
        <Legend color="var(--status-good)" label="Healthy" />
        <Legend color="var(--status-warning)" label="Attention" />
        <Legend color="var(--status-critical)" label="Critical" />
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
