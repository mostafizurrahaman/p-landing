"use client";

import type { ReactNode } from "react";
import { errorMessage } from "@/lib/errors";
import { ErrorState } from "./states";
import { ListSkeleton } from "./skeletons";

/** Loading and error handling for any RTK Query result. */
export function QueryState<T>({
  query,
  children,
}: {
  query: { data?: T; error?: unknown; isLoading: boolean; refetch: () => unknown };
  children: (data: T) => ReactNode;
}) {
  if (query.isLoading) return <ListSkeleton />;
  if (query.data !== undefined) return children(query.data);
  if (query.error) {
    return <ErrorState title={errorMessage(query.error)} onRetry={() => query.refetch()} />;
  }
  return <ListSkeleton />;
}
