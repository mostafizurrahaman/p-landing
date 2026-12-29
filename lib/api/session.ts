import "server-only";
import { cookies, headers } from "next/headers";
import type { NextResponse } from "next/server";
import { API_URL, INTERNAL_HEADERS } from "./server";

export const ACCESS_COOKIE = "ph_access";
export const REFRESH_COOKIE = "ph_refresh";
/** Readable by the browser; holds no secret. Only drives the header button. */
export const MARKER_COOKIE = "ph_signed_in";

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

const base = {
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
} as const;

export function setSession(res: NextResponse, tokens: Tokens) {
  res.cookies.set(ACCESS_COOKIE, tokens.accessToken, { ...base, httpOnly: true });
  res.cookies.set(REFRESH_COOKIE, tokens.refreshToken, { ...base, httpOnly: true });
  res.cookies.set(MARKER_COOKIE, "1", base);
}

export function clearSession(res: NextResponse) {
  for (const name of [ACCESS_COOKIE, REFRESH_COOKIE, MARKER_COOKIE]) res.cookies.delete(name);
}

export async function readTokens() {
  const store = await cookies();
  return {
    accessToken: store.get(ACCESS_COOKIE)?.value,
    refreshToken: store.get(REFRESH_COOKIE)?.value,
  };
}

/** Blocks cross-site form posts and fetches. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  return new URL(origin).host === host;
}

/** Sent with every backend call: our secret, and the visitor's address for rate limiting. */
export async function clientIpHeaders(from?: Headers): Promise<Record<string, string>> {
  const incoming = from ?? (await headers());
  const ip = incoming.get("x-forwarded-for") ?? incoming.get("x-real-ip");
  return { ...INTERNAL_HEADERS, ...(ip ? { "x-forwarded-for": ip } : {}) };
}

export async function refreshTokens(refreshToken: string, from?: Headers): Promise<Tokens | null> {
  const res = await fetch(`${API_URL}/auth/refresh-token`, {
    method: "POST",
    headers: { "content-type": "application/json", ...(await clientIpHeaders(from)) },
    body: JSON.stringify({ refreshToken }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()).data as Tokens;
}
