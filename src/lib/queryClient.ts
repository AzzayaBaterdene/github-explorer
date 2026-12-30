import { QueryClient } from "@tanstack/react-query";
import { ApiShapeError, GitHubError } from "./github";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: shouldRetry,
    },
  },
});

export function shouldRetry(failureCount: number, error: Error): boolean {
  // never retry a shape error
  if (error instanceof ApiShapeError) return false;

  if (error instanceof GitHubError) {
    //retrying cant help
    if (error.kind === "not_found" || error.kind === "rate_limited")
      return false;
    if (error.status !== undefined && error.status < 500) return false; //any other 4xx
  }

  return failureCount < 3;
}
