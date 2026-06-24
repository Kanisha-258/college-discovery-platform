import { SearchX, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

/**
 * EmptyState
 *
 * Displayed when a filtered list returns zero results.
 * Accepts an optional CTA to clear filters / retry.
 */
export function EmptyState({
  title,
  description,
  icon: Icon = SearchX,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-20 text-center",
        className
      )}
    >
      {/* Icon container with gradient ring */}
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-border bg-card">
          <Icon size={36} className="text-muted-foreground" />
        </div>
      </div>

      <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>

      {description && (
        <p className="mb-6 max-w-sm text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}

      {action && (
        <Button
          variant="outline"
          onClick={action.onClick}
          className="border-primary/30 text-primary hover:bg-primary/10"
          id="empty-state-action"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
