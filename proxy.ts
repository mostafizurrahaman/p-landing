import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE, clearSession, refreshTokens, setSession } from "@/lib/api/session";

/** Expiry is only read here; the backend verifies the token on every call. */
function isExpired(token: string | undefined) {
  if (!token) return true;
  try {
    const { exp } = JSON.parse(atob(token.split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/")));
    return typeof exp === "number" && exp - 30 <= Date.now() / 1000;
  } catch {
    return false;
  }
}

/**
 * Pages render on the server, where cookies cannot be written, so an expired
 * access token is renewed here before the page runs.
 */
export async function proxy(request: NextRequest) {
  const login = new URL("/login", request.url);
  login.searchParams.set("next", request.nextUrl.pathname);

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) return NextResponse.redirect(login);
  if (!isExpired(request.cookies.get(ACCESS_COOKIE)?.value)) return NextResponse.next();

  // the backend being down must not sign anyone out
  const tokens = await refreshTokens(refreshToken, request.headers).catch(() => undefined);
  if (tokens === undefined) return NextResponse.next();
  if (tokens === null) {
    const response = NextResponse.redirect(login);
    clearSession(response);
    return response;
  }
  request.cookies.set(ACCESS_COOKIE, tokens.accessToken);
  request.cookies.set(REFRESH_COOKIE, tokens.refreshToken);
  const response = NextResponse.next({ request: { headers: request.headers } });
  setSession(response, tokens);
  return response;
}

export const config = { matcher: ["/dashboard/:path*"] };
