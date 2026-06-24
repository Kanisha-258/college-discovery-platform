import { QueryClient } from "@tanstack/react-query";

// ─────────────────────────────────────────────────────────────────────────────
// TanStack Query Client Configuration
//
// Design decisions:
//   - staleTime 5 min:  College data doesn't change frequently.
//                       Avoids unnecessary refetches on component remounts.
//   - gcTime 10 min:    Keeps data in cache after unmount for fast back-navigation.
//   - retry 2:          Handles transient network failures without spamming the API.
//   - refetchOnWindowFocus false:  Discovery platform — no need to refetch on tab switch.
//   - throwOnError true: Surfaces errors to the nearest <ErrorBoundary> instead of
//                        requiring manual error handling in every component.
// ─────────────────────────────────────────────────────────────────────────────

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,       // 5 minutes
        gcTime: 10 * 60 * 1000,          // 10 minutes
        retry: 2,
        refetchOnWindowFocus: false,
        throwOnError: false,             // handled by feature-level error states
      },
      mutations: {
        retry: 0,                        // mutations should not retry silently
      },
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Singleton for client-side (browser) usage.
// We do NOT export a bare `queryClient` singleton at module level to avoid
// sharing state between different users in server environments.
// Instead, use makeQueryClient() inside the Providers component.
// ─────────────────────────────────────────────────────────────────────────────

let browserQueryClient: QueryClient | undefined;

export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") {
    // Server: always create a new client
    return makeQueryClient();
  }

  // Browser: reuse the singleton
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }

  return browserQueryClient;
}
