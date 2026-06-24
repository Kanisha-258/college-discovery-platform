import { useEffect, useRef, useState } from "react";

interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
  enabled?: boolean;
}

/**
 * useIntersectionObserver
 *
 * Returns a ref to attach to a sentinel element, and a boolean
 * indicating whether that element is currently visible in the viewport.
 *
 * Used to implement infinite scroll: when the sentinel at the bottom
 * of the list becomes visible, trigger `fetchNextPage()`.
 *
 * @example
 * const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });
 *
 * useEffect(() => {
 *   if (isIntersecting && hasNextPage) fetchNextPage();
 * }, [isIntersecting]);
 *
 * return <div ref={ref} />;
 */
export function useIntersectionObserver({
  threshold = 0.1,
  rootMargin = "0px",
  enabled = true,
}: UseIntersectionObserverOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (!enabled || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold, rootMargin }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [enabled, threshold, rootMargin]);

  return { ref, isIntersecting };
}
