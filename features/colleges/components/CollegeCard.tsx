"use client";

import { MapPin, TrendingUp, IndianRupee, Award, GitCompare, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/shared/RatingStars";
import { useCompareStore } from "@/stores/useCompareStore";
import { useUIStore } from "@/stores/useUIStore";
import { formatINR, formatLPA, getTypeLabel, cn } from "@/lib/utils";
import type { College } from "@/types/college";

interface CollegeCardProps {
  college: College;
}

// ─────────────────────────────────────────────
// College type → color mapping
// ─────────────────────────────────────────────

const TYPE_COLORS: Record<string, string> = {
  engineering: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  medical: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  management: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  arts: "bg-pink-500/10 text-pink-500 border-pink-500/20",
  commerce: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  law: "bg-purple-500/10 text-purple-500 border-purple-500/20",
};

const OWNERSHIP_COLORS: Record<string, string> = {
  government: "bg-green-500/10 text-green-600 border-green-500/20",
  private: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  deemed: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  autonomous: "bg-violet-500/10 text-violet-500 border-violet-500/20",
};

/**
 * CollegeCard
 *
 * Molecule component — does NOT read from stores itself (receives college
 * as prop from the grid). Only interacts with compare store for CTA button.
 *
 * Hover lift animation applied via .card-hover utility class from globals.css.
 */
export function CollegeCard({ college }: CollegeCardProps) {
  const { addToCompare, removeFromCompare, isInCompare, isCompareFull } =
    useCompareStore();
  const { setCompareDrawerOpen } = useUIStore();

  const inCompare = isInCompare(college.id);
  const compareFull = isCompareFull();

  const handleCompareToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (inCompare) {
      removeFromCompare(college.id);
    } else {
      addToCompare(college);
      setCompareDrawerOpen(true);
    }
  };

  const placementRate = (college as any).placements?.placementRate;
  const avgPackage = (college as any).placements?.averagePackage;

  return (
    <article
      className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
      aria-label={`${college.name} college card`}
    >
      {/* ── Banner Image ────────────────────────────────────────────────────── */}
      <div className="relative h-36 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900">
        {college.bannerUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={college.bannerUrl}
            alt={`${college.name} campus`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20" />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* NIRF Rank badge */}
        {college.ranking.nirf && (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-black/50 backdrop-blur-sm px-2.5 py-1 text-xs font-bold text-white border border-white/10">
            <Award size={11} className="text-amber-400" />
            <span>#{college.ranking.nirf} NIRF</span>
          </div>
        )}

        {/* Accreditation badges */}
        {college.accreditation.length > 0 && (
          <div className="absolute right-3 top-3 flex gap-1">
            {college.accreditation.slice(0, 1).map((acc) => (
              <span
                key={acc}
                className="rounded-md bg-emerald-500/80 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold text-white"
              >
                {acc.split(" ")[0]}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Card Body ───────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col gap-4 p-5">

        {/* Name & Location */}
        <div>
          <h2 className="mb-1 line-clamp-2 text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
            {college.name}
          </h2>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin size={11} className="flex-shrink-0" />
            <span>{college.location.city}, {college.location.state}</span>
          </div>
        </div>

        {/* Type & Ownership badges */}
        <div className="flex flex-wrap gap-1.5">
          <Badge
            variant="outline"
            className={cn("text-[10px] font-semibold px-2 py-0.5 border", TYPE_COLORS[college.type])}
          >
            {getTypeLabel(college.type)}
          </Badge>
          <Badge
            variant="outline"
            className={cn("text-[10px] font-semibold px-2 py-0.5 border capitalize", OWNERSHIP_COLORS[college.ownership])}
          >
            {college.ownership}
          </Badge>
          {college.established && (
            <Badge variant="outline" className="text-[10px] font-medium px-2 py-0.5 border-border text-muted-foreground">
              Est. {college.established}
            </Badge>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <RatingStars rating={college.rating} size="sm" />
          <span className="text-xs text-muted-foreground">
            ({college.reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        {/* Key Stats Row */}
        <div className="grid grid-cols-3 gap-2">
          <StatPill
            icon={<IndianRupee size={11} />}
            label="Fees/yr"
            value={formatINR(college.annualFees.min)}
          />
          {avgPackage && (
            <StatPill
              icon={<TrendingUp size={11} />}
              label="Avg Pkg"
              value={`${avgPackage} LPA`}
            />
          )}
          {placementRate && (
            <StatPill
              icon={<Award size={11} />}
              label="Placed"
              value={`${placementRate}%`}
            />
          )}
        </div>

        {/* Highlights */}
        {college.highlights && college.highlights.length > 0 && (
          <ul className="flex flex-col gap-1">
            {college.highlights.slice(0, 2).map((highlight, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="line-clamp-1">{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Compare CTA */}
        <div className="mt-auto pt-2">
          <Button
            id={`compare-btn-${college.id}`}
            variant={inCompare ? "default" : "outline"}
            size="sm"
            className={cn(
              "w-full h-9 text-xs font-semibold gap-2 transition-all duration-200",
              inCompare
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5",
              !inCompare && compareFull && "opacity-40 cursor-not-allowed"
            )}
            onClick={handleCompareToggle}
            disabled={!inCompare && compareFull}
            aria-label={
              inCompare
                ? `Remove ${college.name} from compare`
                : `Add ${college.name} to compare`
            }
          >
            {inCompare ? (
              <>
                <Check size={13} />
                Added to Compare
              </>
            ) : (
              <>
                <GitCompare size={13} />
                {compareFull ? "Compare Full (3/3)" : "Add to Compare"}
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────
// Sub-component: stat pill
// ─────────────────────────────────────────────

function StatPill({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-lg bg-muted/60 px-2 py-2 text-center">
      <div className="flex items-center gap-0.5 text-muted-foreground">
        {icon}
      </div>
      <span className="text-[10px] text-muted-foreground leading-none">{label}</span>
      <span className="text-xs font-bold text-foreground leading-tight">{value}</span>
    </div>
  );
}
