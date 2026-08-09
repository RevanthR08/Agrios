import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatINR(value: number) {
  if (Math.abs(value) >= 100000) {
    return "₹" + (value / 100000).toFixed(2).replace(/\.00$/, "") + "L";
  }
  return "₹" + value.toLocaleString("en-IN");
}

export function formatNumber(value: number) {
  return value.toLocaleString("en-IN");
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function daysUntil(iso: string, from = "2026-08-09") {
  const target = new Date(iso).getTime();
  const start = new Date(from).getTime();
  return Math.round((target - start) / (1000 * 60 * 60 * 24));
}
