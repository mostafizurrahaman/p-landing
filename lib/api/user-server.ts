import "server-only";
import { redirect } from "next/navigation";
import { banglaMessage } from "@/lib/errors";
import { API_URL } from "./server";
import { clientIpHeaders, readTokens } from "./session";
import type { ApiResponse } from "./types";

/**
 * A read for the signed-in student, made while the page renders. Never cached.
 * Failures come back as a Bangla message, because thrown server errors lose
 * their text in production.
 */
export async function userFetch<T>(path: string) {
  const { accessToken } = await readTokens();
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { authorization: `Bearer ${accessToken}`, ...(await clientIpHeaders()) },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return { error: banglaMessage(503) };
  }
  if (res.status === 401) redirect("/login");
  const json = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !json) return { error: banglaMessage(res.status, json?.message) };
  return { data: json.data, meta: json.meta! };
}
