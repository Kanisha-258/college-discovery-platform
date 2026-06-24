import {
  TrendingUp,
  Trophy,
  Users,
  BarChart3,
  Building2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatLPA } from "@/lib/utils";
import type { CollegeDetail } from "@/types/college";

interface PlacementStatsProps {
  college: CollegeDetail;
}

/**
 * PlacementStats
 *
 * Renders placement data as:
 *   - 4 key stat cards (avg, highest, median package + placement rate)
 *   - Visual placement rate bar
 *   - Top recruiters as badge chips
 */
export function PlacementStats({ college }: PlacementStatsProps) {
  const { placements } = college;

  if (!placements) {
    return (
      <div className="py-16 text-center text-muted-foreground text-sm">
        Placement data not available.
      </div>
    );
  }

  const stats = [
    {
      icon: <TrendingUp size={20} />,
      label: "Average Package",
      value: formatLPA(placements.averagePackage),
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      icon: <Trophy size={20} />,
      label: "Highest Package",
      value: `₹${placements.highestPackage} Cr`,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      icon: <BarChart3 size={20} />,
      label: "Median Package",
      value: formatLPA(placements.medianPackage),
      color: "text-violet-500",
      bg: "bg-violet-500/10",
      border: "border-violet-500/20",
    },
    {
      icon: <Users size={20} />,
      label: "Placement Rate",
      value: `${placements.placementRate}%`,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle>Placement Statistics ({placements.year})</SectionTitle>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-3 rounded-2xl border p-5 ${stat.border} ${stat.bg}`}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/60 dark:bg-black/20 ${stat.color}`}
            >
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-black text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Placement rate visual bar */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-foreground">
            Overall Placement Rate
          </span>
          <span className="text-lg font-black text-emerald-500">
            {placements.placementRate}%
          </span>
        </div>
        <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-1000"
            style={{ width: `${placements.placementRate}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Based on {placements.year} placement data
        </p>
      </div>

      {/* Top recruiters */}
      {placements.topRecruiters && placements.topRecruiters.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Building2 size={16} className="text-muted-foreground" />
            <h3 className="text-sm font-bold text-foreground">Top Recruiters</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {placements.topRecruiters.map((recruiter) => (
              <Badge
                key={recruiter}
                variant="outline"
                className="text-xs font-semibold px-3 py-1.5 border-border bg-muted/50 text-foreground hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-colors cursor-default"
              >
                {recruiter}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-base font-bold text-foreground flex items-center gap-2">
      <span className="h-4 w-1 rounded-full bg-primary flex-shrink-0" />
      {children}
    </h2>
  );
}
