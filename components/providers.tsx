"use client";

import { useState } from "react";
import {
  QueryClientProvider,
  HydrationBoundary,
  type DehydratedState,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TooltipProvider } from "@/components/ui/tooltip";
import { makeQueryClient } from "@/lib/queryClient";

// ─────────────────────────────────────────────────────────────────────────────
// Providers
//
// Wraps the entire app with:
//   1. QueryClientProvider  — TanStack Query context
//   2. HydrationBoundary    — RSC → Client dehydrated state handoff
//   3. TooltipProvider      — Shadcn tooltip root (required by Radix)
//   4. ReactQueryDevtools   — Dev-only query inspector panel
//
// Design note: QueryClient is created inside useState() so that it is NOT
// shared across requests in server environments. This follows the official
// TanStack Query Next.js App Router pattern.
// ─────────────────────────────────────────────────────────────────────────────

interface ProvidersProps {
  children: React.ReactNode;
  dehydratedState?: DehydratedState;
}

export function Providers({ children, dehydratedState }: ProvidersProps) {
  // useState ensures each component tree gets its own QueryClient instance
  const [queryClient] = useState(() => makeQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={dehydratedState}>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </HydrationBoundary>

      {/* Dev tools only rendered in development */}
      <ReactQueryDevtools
        initialIsOpen={false}
        buttonPosition="bottom-left"
      />
    </QueryClientProvider>
  );
}
