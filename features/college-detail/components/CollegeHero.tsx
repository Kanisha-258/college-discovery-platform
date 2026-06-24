"use client";

import { MapPin, Star, Award, Calendar, ExternalLink, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/shared/RatingStars";
import { AddToCompareButton } from "./AddToCompareButton";
import { formatINR } from "@/lib/utils";
import type { CollegeDetail } from "@/types/college";

interface CollegeHeroProps {
  college: CollegeDetail;
}

const TYPE_LABEL: Record<string, string> = {
  engineering: "Engineering",
  medical: "Medical",
  management: "Management",
  arts: "Arts & Humanities",
  commerce: "Commerce",
  law: "Law",
};

/**
 * CollegeHero
 *
 * Full-width hero section for the College Detail page.
 *
 * Layout:
 *   - Tall banner image with layered gradient overlays
 *   - Floating "Back" breadcrumb top-left
 *   - Official website link top-right
 *   - Bottom band: logo + name + location + rating + badges + CTA
 */
export function CollegeHero({ college }: CollegeHeroProps) {
  return (
    <section className="relative w-full" aria-label="College hero">
      {/* ── Banner + Gradient Stack ────────────────────────────────────────── */}
      <div className="relative h-72 sm:h-80 md:h-96 overflow-hidden bg-slate-900">
        {college.bannerUrl && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={college.bannerUrl}
            alt={`${college.name} campus`}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* Progressive gradient: transparent → black */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
        {/* Left-right vignette for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

        {/* ── Top nav bar overlay ─────────────────────────────────────────── */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 sm:px-6 lg:px-8 pt-4">
          <Link
            href="/colleges"
            className="flex items-center gap-1.5 rounded-lg bg-black/40 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white/90 hover:bg-black/60 transition-colors border border-white/10"
            id="detail-back-link"
          >
            <ChevronLeft size={13} />
            All Colleges
          </Link>

          {college.websiteUrl && (
            <a
              href={college.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg bg-black/40 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white/90 hover:bg-black/60 transition-colors border border-white/10"
              id="detail-website-link"
            >
              Official Website
              <ExternalLink size={11} />
            </a>
          )}
        </div>

        {/* ── Rank badges ─────────────────────────────────────────────────── */}
        <div className="absolute top-14 left-4 sm:left-6 lg:left-8 flex flex-wrap gap-2">
          {college.ranking.nirf && (
            <span className="flex items-center gap-1.5 rounded-lg bg-amber-500/20 border border-amber-400/30 backdrop-blur-sm px-3 py-1 text-xs font-bold text-amber-300">
              <Award size={12} />
              NIRF #{college.ranking.nirf}
            </span>
          )}
          {college.ranking.qs && (
            <span className="flex items-center gap-1.5 rounded-lg bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm px-3 py-1 text-xs font-bold text-blue-300">
              QS #{college.ranking.qs}
            </span>
          )}
        </div>

        {/* ── Bottom hero band ────────────────────────────────────────────── */}
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl border-2 border-white/20 bg-white/10 backdrop-blur-md overflow-hidden flex items-center justify-center shadow-xl">
                {college.logoUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={college.logoUrl}
                    alt={`${college.name} logo`}
                    className="h-full w-full object-contain p-1.5"
                  />
                ) : (
                  <span className="text-2xl font-black text-white">
                    {college.name.charAt(0)}
                  </span>
                )}
              </div>
            </div>

            {/* Name + meta */}
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight mb-1.5 drop-shadow-lg">
                {college.name}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
                <span className="flex items-center gap-1">
                  <MapPin size={13} />
                  {college.location.city}, {college.location.state}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={13} />
                  Est. {college.established}
                </span>
                <span className="flex items-center gap-1">
                  <Star size={13} className="fill-amber-400 text-amber-400" />
                  {college.rating.toFixed(1)}{" "}
                  <span className="text-white/60">
                    ({college.reviewCount.toLocaleString()} reviews)
                  </span>
                </span>
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden sm:block flex-shrink-0">
              <AddToCompareButton college={college} variant="hero" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Below-hero info strip ─────────────────────────────────────────── */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 py-4">
            {/* Type badge */}
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/5 text-primary text-xs font-semibold px-3 py-1"
            >
              {TYPE_LABEL[college.type] ?? college.type}
            </Badge>

            {/* Ownership */}
            <Badge variant="outline" className="capitalize text-xs font-medium">
              {college.ownership}
            </Badge>

            {/* Affiliated to */}
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Affiliated to:{" "}
              <span className="font-medium text-foreground">
                {college.affiliatedTo}
              </span>
            </span>

            {/* Accreditations */}
            <div className="flex flex-wrap gap-1.5 ml-auto">
              {college.accreditation.map((acc) => (
                <Badge
                  key={acc}
                  className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[10px] font-bold px-2 py-0.5"
                  variant="outline"
                >
                  {acc}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
