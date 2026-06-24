import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatINR } from "@/lib/utils";
import type { CollegeDetail, CourseLevel } from "@/types/college";

interface CoursesTableProps {
  college: CollegeDetail;
}

const LEVEL_COLORS: Record<CourseLevel, string> = {
  UG: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  PG: "bg-violet-500/10 text-violet-500 border-violet-500/20",
  PhD: "bg-amber-500/10 text-amber-600 border-amber-500/20",
};

/**
 * CoursesTable
 *
 * Responsive course list:
 *   - Desktop: full Shadcn Table
 *   - Mobile:  stacked card per course
 *
 * Displays: Course name, level badge, duration, seats, fees range, cutoff.
 */
export function CoursesTable({ college }: CoursesTableProps) {
  const { courses } = college;

  if (!courses || courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <GraduationCap size={40} className="text-muted-foreground mb-3 opacity-40" />
        <p className="text-sm text-muted-foreground">
          Course information not available.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionTitle>Courses &amp; Fees</SectionTitle>

      {/* ── Desktop Table ──────────────────────────────────────────────────── */}
      <div className="hidden md:block rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="font-semibold text-foreground w-[35%]">Course</TableHead>
              <TableHead className="font-semibold text-foreground">Level</TableHead>
              <TableHead className="font-semibold text-foreground">Duration</TableHead>
              <TableHead className="font-semibold text-foreground">Seats</TableHead>
              <TableHead className="font-semibold text-foreground">Annual Fees</TableHead>
              <TableHead className="font-semibold text-foreground">Cutoff</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses.map((course) => (
              <TableRow
                key={course.id}
                className="hover:bg-primary/5 transition-colors"
              >
                <TableCell className="font-medium text-foreground leading-snug py-4">
                  {course.name}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`text-[10px] font-bold px-2 py-0.5 border ${LEVEL_COLORS[course.level]}`}
                  >
                    {course.level}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {course.duration}
                </TableCell>
                <TableCell className="text-sm font-medium text-foreground">
                  {course.seats}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">
                      {formatINR(course.fees.min)}
                    </span>
                    {course.fees.max > course.fees.min && (
                      <span className="text-xs text-muted-foreground">
                        up to {formatINR(course.fees.max)}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  {course.cutoff ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold text-foreground">
                        {course.cutoff.exam}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {course.cutoff.rank
                          ? `Rank ≤ ${course.cutoff.rank.toLocaleString()}`
                          : course.cutoff.percentile
                          ? `${course.cutoff.percentile}%ile`
                          : "—"}
                      </span>
                      <span className="text-[10px] text-muted-foreground/60">
                        {course.cutoff.category}
                      </span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground text-xs">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* ── Mobile Cards ───────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 md:hidden">
        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-xl border border-border bg-card p-4 flex flex-col gap-3"
          >
            {/* Course name + level */}
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold text-foreground text-sm leading-snug flex-1">
                {course.name}
              </h3>
              <Badge
                variant="outline"
                className={`text-[10px] font-bold px-2 py-0.5 border flex-shrink-0 ${LEVEL_COLORS[course.level]}`}
              >
                {course.level}
              </Badge>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <MobileStat label="Duration" value={course.duration} />
              <MobileStat label="Seats" value={String(course.seats)} />
              <MobileStat label="Fees/yr" value={formatINR(course.fees.min)} />
            </div>

            {/* Cutoff */}
            {course.cutoff && (
              <div className="rounded-lg bg-muted/50 px-3 py-2 text-xs">
                <span className="text-muted-foreground">Cutoff: </span>
                <span className="font-semibold text-foreground">
                  {course.cutoff.exam}
                </span>
                {" — "}
                <span className="text-muted-foreground">
                  {course.cutoff.rank
                    ? `Rank ≤ ${course.cutoff.rank.toLocaleString()}`
                    : `${course.cutoff.percentile}%ile`}{" "}
                  ({course.cutoff.category})
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <span className="text-sm font-semibold text-foreground">{value}</span>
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
