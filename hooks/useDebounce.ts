import { useEffect, useState } from "react";

/**
 * useDebounce
 *
 * Returns a debounced copy of `value` that only updates after
 * `delay` milliseconds of inactivity.
 *
 * Used for search inputs to avoid firing an API call on every keystroke.
 *
 * @example
 * const debouncedSearch = useDebounce(searchQuery, 300);
 * // Use debouncedSearch as the TanStack Query key
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
