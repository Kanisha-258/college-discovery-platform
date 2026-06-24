import { ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/shared/RatingStars";
import { formatDate } from "@/lib/utils";
import type { CollegeDetail } from "@/types/college";

interface ReviewSectionProps {
  college: CollegeDetail;
}

/**
 * ReviewSection
 *
 * Renders:
 *   - Overall rating summary card with star breakdown visual
 *   - Individual review cards with pros/cons chips
 */
export function ReviewSection({ college }: ReviewSectionProps) {
  const { reviews, rating, reviewCount } = college;

  if (!reviews || reviews.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center gap-3">
        <MessageSquare size={36} className="text-muted-foreground opacity-30" />
        <p className="text-sm text-muted-foreground">No reviews yet.</p>
      </div>
    );
  }

  // Compute star-level breakdown (approximate from mock data)
  const breakdown = computeBreakdown(reviews.map((r) => r.rating));

  return (
    <div className="flex flex-col gap-8">
      <SectionTitle>Student Reviews</SectionTitle>

      {/* Rating summary */}
      <div className="flex flex-col sm:flex-row gap-6 rounded-2xl border border-border bg-card p-6">
        {/* Big rating number */}
        <div className="flex flex-col items-center justify-center sm:min-w-[120px]">
          <span className="text-5xl font-black text-foreground">
            {rating.toFixed(1)}
          </span>
          <RatingStars rating={rating} size="md" showValue={false} className="mt-2" />
          <span className="mt-1.5 text-xs text-muted-foreground">
            {reviewCount.toLocaleString()} reviews
          </span>
        </div>

        {/* Star breakdown bars */}
        <div className="flex flex-col gap-2 flex-1">
          {[5, 4, 3, 2, 1].map((star) => {
            const pct = breakdown[star] ?? 0;
            return (
              <div key={star} className="flex items-center gap-3">
                <span className="text-xs font-semibold text-muted-foreground w-3">
                  {star}
                </span>
                <span className="text-amber-400 text-sm">★</span>
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-8 text-right">
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review cards */}
      <div className="flex flex-col gap-5">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-4 hover:border-primary/20 transition-colors"
          >
            {/* Header: avatar + name + batch + date */}
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 text-white font-bold text-sm">
                {review.avatarInitials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-foreground text-sm">
                    {review.author}
                  </span>
                  <Badge
                    variant="outline"
                    className="text-[10px] font-medium border-border text-muted-foreground"
                  >
                    Batch of {review.batch}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <RatingStars rating={review.rating} size="sm" showValue={false} />
                  <span className="text-xs text-muted-foreground">
                    {formatDate(review.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Review title + body */}
            <div>
              <h3 className="font-bold text-foreground text-sm mb-1">
                {review.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {review.body}
              </p>
            </div>

            {/* Pros & Cons */}
            {(review.pros?.length > 0 || review.cons?.length > 0) && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Pros */}
                {review.pros?.length > 0 && (
                  <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/15 p-3">
                    <div className="flex items-center gap-1.5 mb-2">
                      <ThumbsUp size={12} className="text-emerald-500" />
                      <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                        Pros
                      </span>
                    </div>
                    <ul className="flex flex-col gap-1">
                      {review.pros.map((pro, i) => (
                        <li
                          key={i}
                          className="text-xs text-foreground flex items-start gap-1.5"
                        >
                          <span className="text-emerald-500 mt-0.5">+</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Cons */}
                {review.cons?.length > 0 && (
                  <div className="rounded-xl bg-red-500/5 border border-red-500/15 p-3">
                    <div className="flex items-center gap-1.5 mb-2">
                      <ThumbsDown size={12} className="text-red-500" />
                      <span className="text-xs font-bold text-red-500 uppercase tracking-wide">
                        Cons
                      </span>
                    </div>
                    <ul className="flex flex-col gap-1">
                      {review.cons.map((con, i) => (
                        <li
                          key={i}
                          className="text-xs text-foreground flex items-start gap-1.5"
                        >
                          <span className="text-red-500 mt-0.5">−</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

/**
 * Converts an array of 1–5 ratings into percentage per star level.
 * If only 1 review exists, 100% weight goes to that star.
 */
function computeBreakdown(ratings: number[]): Record<number, number> {
  if (ratings.length === 0) return {};
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const r of ratings) {
    const star = Math.round(r);
    counts[star] = (counts[star] ?? 0) + 1;
  }
  const total = ratings.length;
  return Object.fromEntries(
    Object.entries(counts).map(([star, count]) => [
      star,
      Math.round((count / total) * 100),
    ])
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
