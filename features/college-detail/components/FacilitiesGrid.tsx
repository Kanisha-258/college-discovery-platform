import {
  BookOpen,
  Home,
  Trophy,
  Heart,
  FlaskConical,
  UtensilsCrossed,
  Wifi,
  Car,
  Dumbbell,
  Stethoscope,
  Theater,
  Bus,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CollegeDetail } from "@/types/college";

interface FacilitiesGridProps {
  college: CollegeDetail;
}

// ─────────────────────────────────────────────
// Lucide icon string → component map
// Mirrors the icon names stored in the mock data
// ─────────────────────────────────────────────

const ICON_MAP: Record<string, LucideIcon> = {
  BookOpen,
  Home,
  Trophy,
  Heart,
  FlaskConical,
  UtensilsCrossed,
  Wifi,
  Car,
  Dumbbell,
  Stethoscope,
  Theater,
  Bus,
};

/**
 * FacilitiesGrid
 *
 * Renders available/unavailable facilities as an icon grid.
 * Available facilities are highlighted; unavailable are dimmed.
 * Falls back to a generic square icon if the name isn't in the map.
 */
export function FacilitiesGrid({ college }: FacilitiesGridProps) {
  const { facilities } = college;

  if (!facilities || facilities.length === 0) {
    return (
      <p className="text-sm text-muted-foreground py-8 text-center">
        Facility information not available.
      </p>
    );
  }

  const available = facilities.filter((f) => f.available);
  const unavailable = facilities.filter((f) => !f.available);

  return (
    <div className="flex flex-col gap-6">
      <SectionTitle>Campus Facilities</SectionTitle>

      {/* Available */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-emerald-500">
          Available ({available.length})
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {available.map((facility) => (
            <FacilityTile
              key={facility.name}
              name={facility.name}
              iconName={facility.icon}
              available={true}
            />
          ))}
        </div>
      </div>

      {/* Unavailable */}
      {unavailable.length > 0 && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Not Available ({unavailable.length})
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {unavailable.map((facility) => (
              <FacilityTile
                key={facility.name}
                name={facility.name}
                iconName={facility.icon}
                available={false}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Individual facility tile
// ─────────────────────────────────────────────

function FacilityTile({
  name,
  iconName,
  available,
}: {
  name: string;
  iconName: string;
  available: boolean;
}) {
  const Icon = ICON_MAP[iconName] ?? BookOpen;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2.5 rounded-2xl border p-4 text-center transition-colors",
        available
          ? "border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10"
          : "border-border bg-muted/30 opacity-50"
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl",
          available
            ? "bg-emerald-500/15 text-emerald-500"
            : "bg-muted text-muted-foreground"
        )}
      >
        <Icon size={20} />
      </div>
      <span
        className={cn(
          "text-xs font-semibold leading-tight",
          available ? "text-foreground" : "text-muted-foreground"
        )}
      >
        {name}
      </span>
      {/* Available indicator */}
      <span
        className={cn(
          "text-[10px] font-medium",
          available ? "text-emerald-500" : "text-muted-foreground"
        )}
      >
        {available ? "✓ Available" : "✗ N/A"}
      </span>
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
