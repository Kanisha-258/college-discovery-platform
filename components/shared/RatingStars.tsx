import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number; // 1–5
  showValue?: boolean;
  size?: "sm" | "md";
  className?: string;
}

/**
 * RatingStars
 *
 * Renders up to 5 filled/empty star icons.
 * Supports fractional ratings via CSS clip-path on the last star.
 */
export function RatingStars({
  rating,
  showValue = true,
  size = "sm",
  className,
}: RatingStarsProps) {
  const clampedRating = Math.min(5, Math.max(0, rating));
  const fullStars = Math.floor(clampedRating);
  const partialFill = clampedRating % 1; // 0.0–0.99

  const iconSize = size === "sm" ? 12 : 15;

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const isFull = i < fullStars;
          const isPartial = i === fullStars && partialFill > 0;

          return (
            <span key={i} className="relative inline-block">
              {/* Background (empty) star */}
              <Star
                size={iconSize}
                className="text-slate-300 dark:text-slate-600"
                fill="currentColor"
              />
              {/* Foreground (filled) star — clipped for partial */}
              {(isFull || isPartial) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: isFull ? "100%" : `${partialFill * 100}%` }}
                >
                  <Star
                    size={iconSize}
                    className="text-amber-400"
                    fill="currentColor"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>

      {showValue && (
        <span
          className={cn(
            "font-semibold tabular-nums text-foreground",
            size === "sm" ? "text-xs" : "text-sm"
          )}
        >
          {clampedRating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
