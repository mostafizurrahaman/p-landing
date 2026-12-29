import { NextResponse } from "next/server";
import { API_URL } from "@/lib/api/server";
import { clientIpHeaders, isSameOrigin, readTokens, refreshTokens, setSession } from "@/lib/api/session";

/** Separate from the proxy because the backend answers with a new token pair. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  }
  const body = await request.text();
  const { accessToken, refreshToken } = await readTokens();
  const ip = await clientIpHeaders();
  const send = (token?: string) =>
    fetch(`${API_URL}/auth/change-password`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}`, ...ip },
      body,
      cache: "no-store",
    });

  try {
    let upstream = await send(accessToken);
    if (upstream.status === 401 && refreshToken) {
      const renewed = await refreshTokens(refreshToken);
      if (renewed) upstream = await send(renewed.accessToken);
    }
    const json = await upstream.json();
    if (!upstream.ok) {
      return NextResponse.json({ success: false, message: json.message }, { status: upstream.status });
    }
    const response = NextResponse.json({ success: true });
    setSession(response, json.data);
    return response;
  } catch {
    return NextResponse.json({ success: false, message: "Backend unavailable" }, { status: 503 });
  }
}
