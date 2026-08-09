"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { formatDate } from "@/lib/utils";

export function TrendArea({
  data,
  dataKey,
  color,
  unit = "",
  height = 180,
  domain,
}: {
  data: Record<string, number | string>[];
  dataKey: string;
  color: string;
  unit?: string;
  height?: number;
  domain?: [number, number];
}) {
  const gradId = `grad-${dataKey}-${color.replace("#", "")}`;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.28} />
            <stop offset="100%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--gridline, #e1e0d9)" strokeDasharray="0" />
        <XAxis
          dataKey="date"
          tickFormatter={(d) => formatDate(d)}
          tick={{ fontSize: 10.5, fill: "var(--ink-muted)" }}
          axisLine={{ stroke: "#c3c2b7" }}
          tickLine={false}
          minTickGap={28}
        />
        <YAxis
          tick={{ fontSize: 10.5, fill: "var(--ink-muted)" }}
          axisLine={false}
          tickLine={false}
          width={34}
          domain={domain ?? ["auto", "auto"]}
        />
        <Tooltip
          formatter={(value: number) => [`${value}${unit}`, ""]}
          labelFormatter={(d) => formatDate(String(d))}
          contentStyle={{
            borderRadius: 10,
            border: "1px solid rgba(11,11,11,0.10)",
            fontSize: 12,
            boxShadow: "0 4px 16px rgba(16,35,26,0.12)",
          }}
        />
        <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill={`url(#${gradId})`} dot={false} activeDot={{ r: 4 }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
