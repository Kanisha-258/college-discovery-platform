import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// ─────────────────────────────────────────────
// Tailwind class merger (Shadcn standard)
// ─────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─────────────────────────────────────────────
// Currency formatter (INR)
// ─────────────────────────────────────────────

export function formatINR(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)} L`;
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(0)}K`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

// ─────────────────────────────────────────────
// LPA (Lakhs Per Annum) formatter for salaries
// ─────────────────────────────────────────────

export function formatLPA(lpa: number): string {
  return `₹${lpa.toFixed(1)} LPA`;
}

// ─────────────────────────────────────────────
// Percentage formatter
// ─────────────────────────────────────────────

export function formatPercentage(value: number): string {
  return `${value.toFixed(0)}%`;
}

// ─────────────────────────────────────────────
// Truncate long strings
// ─────────────────────────────────────────────

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + "…";
}

// ─────────────────────────────────────────────
// Generate avatar initials from a name
// ─────────────────────────────────────────────

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

// ─────────────────────────────────────────────
// Format a date string to readable format
// ─────────────────────────────────────────────

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// ─────────────────────────────────────────────
// Admission chance → color mapping
// ─────────────────────────────────────────────

export function getChanceColor(
  chance: "high" | "medium" | "low"
): string {
  switch (chance) {
    case "high":
      return "text-emerald-600 bg-emerald-50 border-emerald-200";
    case "medium":
      return "text-amber-600 bg-amber-50 border-amber-200";
    case "low":
      return "text-red-600 bg-red-50 border-red-200";
  }
}

// ─────────────────────────────────────────────
// College type → display label
// ─────────────────────────────────────────────

export function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    engineering: "Engineering",
    medical: "Medical",
    arts: "Arts & Humanities",
    commerce: "Commerce",
    law: "Law",
    management: "Management",
  };
  return labels[type] ?? type;
}
