import { CalendarClock, ExternalLink, FileText, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/utils";
import type { CollegeDetail } from "@/types/college";

interface AdmissionInfoProps {
  college: CollegeDetail;
}

/**
 * AdmissionInfo
 *
 * Renders:
 *   - Accepted entrance exams (badge row)
 *   - Application deadline with countdown-style display
 *   - Seat matrix table by category
 *   - Official portal link
 */
export function AdmissionInfo({ college }: AdmissionInfoProps) {
  const { admissionProcess } = college;

  if (!admissionProcess) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        Admission information not available.
      </p>
    );
  }

  const deadlineDate = new Date(admissionProcess.applicationDeadline);
  const today = new Date();
  const daysLeft = Math.ceil(
    (deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  const isPast = daysLeft < 0;

  const totalSeats = admissionProcess.seatMatrix.reduce(
    (sum, row) => sum + row.seats,
    0
  );

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle>Admission Process</SectionTitle>

      {/* Exams accepted */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText size={16} className="text-primary" />
          <h3 className="text-sm font-bold text-foreground">
            Accepted Entrance Exams
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {admissionProcess.examsAccepted.map((exam) => (
            <Badge
              key={exam}
              className="bg-primary/10 text-primary border border-primary/20 font-semibold text-sm px-4 py-1.5"
              variant="outline"
            >
              {exam}
            </Badge>
          ))}
        </div>
      </section>

      {/* Application deadline */}
      <section className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <CalendarClock size={16} className="text-primary" />
          <h3 className="text-sm font-bold text-foreground">
            Application Deadline
          </h3>
        </div>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-2xl font-black text-foreground">
              {formatDate(admissionProcess.applicationDeadline)}
            </p>
            <p
              className={`text-sm font-medium mt-1 ${
                isPast
                  ? "text-red-500"
                  : daysLeft <= 30
                  ? "text-amber-500"
                  : "text-emerald-500"
              }`}
            >
              {isPast
                ? "Application period has ended"
                : daysLeft === 0
                ? "Last day to apply!"
                : `${daysLeft} days remaining`}
            </p>
          </div>
          {!isPast && (
            <div
              className={`flex flex-col items-center justify-center h-16 w-16 rounded-2xl font-black text-2xl border-2 ${
                daysLeft <= 30
                  ? "border-amber-400 text-amber-500 bg-amber-50 dark:bg-amber-950/20"
                  : "border-emerald-400 text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20"
              }`}
            >
              <span className="leading-none">{daysLeft}</span>
              <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-widest mt-0.5">
                days
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Seat matrix */}
      {admissionProcess.seatMatrix.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Users size={16} className="text-primary" />
            <h3 className="text-sm font-bold text-foreground">
              Seat Matrix
            </h3>
            <Badge variant="outline" className="text-xs font-semibold">
              Total: {totalSeats} seats
            </Badge>
          </div>

          <div className="rounded-xl border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="font-semibold text-foreground">
                    Category
                  </TableHead>
                  <TableHead className="font-semibold text-foreground text-right">
                    Seats
                  </TableHead>
                  <TableHead className="font-semibold text-foreground text-right">
                    Share
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {admissionProcess.seatMatrix.map((row) => {
                  const share = Math.round((row.seats / totalSeats) * 100);
                  return (
                    <TableRow
                      key={row.category}
                      className="hover:bg-primary/5 transition-colors"
                    >
                      <TableCell className="font-medium text-foreground">
                        {row.category}
                      </TableCell>
                      <TableCell className="text-right font-bold text-foreground">
                        {row.seats}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary/60"
                              style={{ width: `${share}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-9 text-right">
                            {share}%
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </section>
      )}

      {/* Official portal link */}
      {admissionProcess.officialPortal && (
        <a
          href={admissionProcess.officialPortal}
          target="_blank"
          rel="noopener noreferrer"
          id="admission-portal-link"
          className="flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-5 py-4 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
        >
          Apply on Official Portal
          <ExternalLink size={14} />
        </a>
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
