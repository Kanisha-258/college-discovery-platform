"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFiltersStore } from "@/stores/useFiltersStore";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
}

/**
 * SearchBar
 *
 * Controlled input that writes to useFiltersStore with a 350ms debounce.
 * Maintains local state for instant visual feedback while the debounced
 * value is what gets written to the store (and thus the query key).
 */
export function SearchBar({ className }: SearchBarProps) {
  const { filters, setFilter } = useFiltersStore();

  // Local state for instant visual feedback on every keystroke
  const [localValue, setLocalValue] = useState(filters.search ?? "");

  // Debounced value written to Zustand (triggers TanStack Query refetch)
  const debouncedValue = useDebounce(localValue, 350);

  useEffect(() => {
    setFilter("search", debouncedValue);
  }, [debouncedValue, setFilter]);

  // Keep local in sync if external reset clears the filter
  useEffect(() => {
    if (filters.search === "" && localValue !== "") {
      setLocalValue("");
    }
  }, [filters.search]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleClear = () => {
    setLocalValue("");
    setFilter("search", "");
  };

  return (
    <div className={cn("relative", className)}>
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
      />
      <Input
        id="college-search-input"
        type="text"
        placeholder="Search by name, city, or state…"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        className="pl-9 pr-9 h-11 bg-card border-border focus-visible:ring-primary/50 text-sm placeholder:text-muted-foreground"
        aria-label="Search colleges"
      />
      {localValue && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:text-foreground"
          onClick={handleClear}
          aria-label="Clear search"
          id="search-clear-btn"
        >
          <X size={14} />
        </Button>
      )}
    </div>
  );
}
