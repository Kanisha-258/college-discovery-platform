import { useEffect, useState } from "react";

/**
 * useLocalStorage
 *
 * A typed useState wrapper that syncs to localStorage.
 * SSR-safe: reads from localStorage only on mount (avoids hydration mismatch).
 *
 * @example
 * const [recentViews, setRecentViews] = useLocalStorage<string[]>("recent-views", []);
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // Read from localStorage on mount only (SSR safety)
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.warn(`useLocalStorage: could not read key "${key}"`, error);
    }
  }, [key]);

  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      const newValue =
        typeof value === "function"
          ? (value as (prev: T) => T)(storedValue)
          : value;
      setStoredValue(newValue);
      window.localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.warn(`useLocalStorage: could not write key "${key}"`, error);
    }
  };

  return [storedValue, setValue];
}
