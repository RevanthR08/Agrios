"use client";

import { ComposedChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { formatDate } from "@/lib/utils";
import type { MarketPricePoint } from "@/lib/types";

export function PriceChart({ history, forecast }: { history: MarketPricePoint[]; forecast: MarketPricePoint[] }) {
  const bridge = history[history.length - 1];
  const merged = [
    ...history.map((h) => ({ date: h.date, actual: h.price, predicted: null as number | null })),
    ...forecast.map((f, i) => ({ date: f.date, actual: null as number | null, predicted: f.price, bridge: i === 0 ? bridge.price : undefined })),
  ];
  if (merged.length) {
    merged[history.length - 1] = { ...merged[history.length - 1], predicted: bridge.price };
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={merged} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#e1e0d9" />
        <XAxis dataKey="date" tickFormatter={(d) => formatDate(d)} tick={{ fontSize: 10.5, fill: "var(--ink-muted)" }} axisLine={{ stroke: "#c3c2b7" }} tickLine={false} minTickGap={24} />
        <YAxis tick={{ fontSize: 10.5, fill: "var(--ink-muted)" }} axisLine={false} tickLine={false} width={34} domain={["auto", "auto"]} />
        <Tooltip
          formatter={(value: number, name: string) => [`₹${value}`, name === "actual" ? "Actual price" : "Predicted price"]}
          labelFormatter={(d) => formatDate(String(d))}
          contentStyle={{ borderRadius: 10, border: "1px solid rgba(11,11,11,0.10)", fontSize: 12, boxShadow: "0 4px 16px rgba(16,35,26,0.12)" }}
        />
        <Legend
          verticalAlign="top"
          height={28}
          iconType="plainline"
          formatter={(value) => <span style={{ fontSize: 12, color: "var(--ink-secondary)" }}>{value}</span>}
        />
        <Line type="monotone" dataKey="actual" name="Actual" stroke="var(--cat-1)" strokeWidth={2.25} dot={false} activeDot={{ r: 4 }} connectNulls={false} />
        <Line type="monotone" dataKey="predicted" name="AI forecast" stroke="var(--cat-1)" strokeWidth={2.25} strokeDasharray="5 4" dot={false} activeDot={{ r: 4 }} connectNulls />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
