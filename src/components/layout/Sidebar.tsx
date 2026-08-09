"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Map as MapIcon,
  Leaf,
  Droplets,
  TrendingUp,
  Truck,
  Sparkles,
  ShieldAlert,
  Sprout,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Overview", icon: LayoutGrid },
  { href: "/map", label: "Farm Network", icon: MapIcon },
  { href: "/crop-health", label: "Crop Health", icon: Leaf },
  { href: "/irrigation", label: "Irrigation", icon: Droplets },
  { href: "/market", label: "Market AI", icon: TrendingUp },
  { href: "/supply-chain", label: "Supply Chain", icon: Truck },
  { href: "/risk", label: "Risk Engine", icon: ShieldAlert },
  { href: "/assistant", label: "Ask AGRIOS", icon: Sparkles },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-[var(--border-hairline)] bg-[var(--surface)] h-screen sticky top-0">
      <div className="flex items-center gap-2.5 px-6 h-16 border-b border-[var(--border-hairline)]">
        <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--brand-500)] text-white">
          <Sprout size={19} strokeWidth={2.4} />
        </div>
        <div className="leading-tight">
          <div className="font-bold text-[15px] tracking-tight text-[var(--ink-primary)]">AGRIOS</div>
          <div className="text-[10.5px] text-[var(--ink-muted)] font-medium">Farm Intelligence OS</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13.5px] font-medium transition-colors",
                active
                  ? "bg-[var(--brand-50)] text-[var(--brand-700)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--surface-sunken)] hover:text-[var(--ink-primary)]"
              )}
            >
              <Icon size={17} strokeWidth={2.2} className={active ? "text-[var(--brand-600)]" : "text-[var(--ink-muted)] group-hover:text-[var(--ink-secondary)]"} />
              {item.label}
              {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--brand-500)]" />}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-[var(--border-hairline)]">
        <div className="rounded-[var(--radius-sm)] bg-[var(--surface-sunken)] p-3">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--ink-primary)]">
            <span className="relative h-2 w-2 rounded-full bg-[var(--status-good)] live-dot" />
            Digital Twin — Live
          </div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-1 leading-snug">
            10 farms syncing satellite, weather &amp; IoT data every 15 min.
          </p>
        </div>
      </div>
    </aside>
  );
}
