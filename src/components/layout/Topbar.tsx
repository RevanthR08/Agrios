"use client";

import { Bell, Search, ChevronDown } from "lucide-react";
import { FEATURED_FARM } from "@/lib/mock-data";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[var(--border-hairline)] bg-[var(--surface)]/90 backdrop-blur px-4 lg:px-6">
      <div className="hidden md:flex items-center gap-2 flex-1 max-w-sm">
        <div className="relative w-full">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
          <input
            placeholder="Search farms, buyers, crops…"
            className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--surface-sunken)] py-2 pl-9 pr-3 text-[13px] outline-none focus:border-[var(--brand-400)] focus:bg-white transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 md:hidden font-bold text-[15px] text-[var(--ink-primary)]">AGRIOS</div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button className="hidden sm:flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--surface)] pl-1 pr-3 py-1 text-[12.5px] font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-sunken)] transition-colors">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-100)] text-[var(--brand-700)] text-[11px] font-bold">
            {FEATURED_FARM.location.state.slice(0, 2).toUpperCase()}
          </span>
          {FEATURED_FARM.location.district}
          <ChevronDown size={13} />
        </button>

        <button className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--surface-sunken)] transition-colors">
          <Bell size={17} className="text-[var(--ink-secondary)]" />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[var(--status-critical)]" />
        </button>

        <div className="flex items-center gap-2 pl-1">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[var(--brand-400)] to-[var(--brand-600)] flex items-center justify-center text-white text-xs font-bold">
            RK
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="text-[12.5px] font-semibold text-[var(--ink-primary)]">Revanth K.</div>
            <div className="text-[10.5px] text-[var(--ink-muted)]">Farm Analyst</div>
          </div>
        </div>
      </div>
    </header>
  );
}
