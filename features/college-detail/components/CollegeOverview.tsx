import {
  Building2,
  BookOpen,
  Landmark,
  GraduationCap,
  IndianRupee,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/utils";
import type { CollegeDetail } from "@/types/college";

interface CollegeOverviewProps {
  college: CollegeDetail;
}

/**
 * CollegeOverview
 *
 * Renders:
 *   - Long-form "About" description
 *   - Quick facts grid (established, type, ownership, fees, reviews)
 *   - Highlights bullet list
 *   - Accreditation badges (repeated here for tab-context completeness)
 */
export function CollegeOverview({ college }: CollegeOverviewProps) {
  const quickFacts = [
    {
      icon: <Landmark size={16} />,
      label: "Established",
      value: String(college.established),
    },
    {
      icon: <BookOpen size={16} />,
      label: "Affiliated To",
      value: college.affiliatedTo,
    },
    {
      icon: <Building2 size={16} />,
      label: "Ownership",
      value: college.ownership.charAt(0).toUpperCase() + college.ownership.slice(1),
    },
    {
      icon: <GraduationCap size={16} />,
      label: "College Type",
      value:
        college.type.charAt(0).toUpperCase() + college.type.slice(1),
    },
    {
      icon: <IndianRupee size={16} />,
      label: "Fees Range",
      value: `${formatINR(college.annualFees.min)} – ${formatINR(college.annualFees.max)} /yr`,
    },
    {
      icon: <Users size={16} />,
      label: "Student Reviews",
      value: `${college.reviewCount.toLocaleString()} reviews`,
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* About */}
      <section>
        <SectionTitle>About {college.name}</SectionTitle>
        <p className="text-sm leading-7 text-muted-foreground">
          {college.about || college.summary}
        </p>
      </section>

      {/* Quick Facts */}
      <section>
        <SectionTitle>Quick Facts</SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4"
            >
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {fact.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-0.5">{fact.label}</p>
                <p className="text-sm font-semibold text-foreground leading-snug">
                  {fact.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      {college.highlights && college.highlights.length > 0 && (
        <section>
          <SectionTitle>Key Highlights</SectionTitle>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {college.highlights.map((highlight, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5"
              >
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary text-xs font-bold">
                  ✓
                </span>
                <span className="text-sm text-foreground leading-snug">{highlight}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Accreditations */}
      {college.accreditation.length > 0 && (
        <section>
          <SectionTitle>Accreditations &amp; Rankings</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {college.accreditation.map((acc) => (
              <Badge
                key={acc}
                variant="outline"
                className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 font-semibold px-3 py-1 text-xs"
              >
                {acc}
              </Badge>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Section title sub-component
// ─────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-base font-bold text-foreground flex items-center gap-2">
      <span className="h-4 w-1 rounded-full bg-primary flex-shrink-0" />
      {children}
    </h2>
  );
}
