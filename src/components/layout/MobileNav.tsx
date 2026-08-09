"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Map as MapIcon, Leaf, TrendingUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home", icon: LayoutGrid },
  { href: "/map", label: "Farms", icon: MapIcon },
  { href: "/crop-health", label: "Health", icon: Leaf },
  { href: "/market", label: "Market", icon: TrendingUp },
  { href: "/assistant", label: "Ask AI", icon: Sparkles },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex items-stretch border-t border-[var(--border-hairline)] bg-[var(--surface)]/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      {NAV.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10.5px] font-medium",
              active ? "text-[var(--brand-600)]" : "text-[var(--ink-muted)]"
            )}
          >
            <Icon size={19} strokeWidth={active ? 2.4 : 2} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
