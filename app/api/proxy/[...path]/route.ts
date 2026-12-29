import { NextRequest, NextResponse } from "next/server";
import { API_URL } from "@/lib/api/server";
import { seal } from "@/lib/payload";
import {
  clearSession,
  clientIpHeaders,
  isSameOrigin,
  readTokens,
  refreshTokens,
  setSession,
  type Tokens,
} from "@/lib/api/session";

/** Only what the student app needs. Token-issuing routes have their own handlers. */
const ALLOWED = [
  /^auth\/(signup|resend-signup-otp|verify-signup-otp|forgot-password|verify-reset-otp|reset-password)$/,
  /^user\/me$/,
  /^exams\/(all|[a-f\d]{24})$/i,
  /^exam-attempts\//,
  /^exam-results\/(my-results|leaderboard\/[\w-]+|attempt\/[a-f\d]{24})$/i,
  /^bookmarks(\/[a-f\d]{24})?$/i,
  /^user-mastery\/(overview|weak-topics)$/,
  /^(subject|category|topic)\/published$/,
  /^blogs\/[^/?#]+\/view$/,
];

async function handle(request: NextRequest, ctx: RouteContext<"/api/proxy/[...path]">) {
  const { path } = await ctx.params;
  const target = path.join("/");

  if (path.some((p) => p.includes("..")) || !ALLOWED.some((rule) => rule.test(target))) {
    return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
  }
  const isWrite = request.method !== "GET";
  if (isWrite && !isSameOrigin(request)) {
    return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  }

  const body = isWrite ? await request.text() : undefined;
  const { accessToken, refreshToken } = await readTokens();
  const ip = await clientIpHeaders();

  const send = (token?: string) =>
    fetch(`${API_URL}/${target}${request.nextUrl.search}`, {
      method: request.method,
      headers: {
        ...ip,
        ...(body ? { "content-type": "application/json" } : {}),
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: body || undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });

  try {
    let upstream = await send(accessToken);
    let renewed: Tokens | null = null;

    if (upstream.status === 401 && refreshToken) {
      renewed = await refreshTokens(refreshToken);
      if (renewed) upstream = await send(renewed.accessToken);
    }

    // errors too, so the response format never shows in the network tab
    const text = JSON.stringify(await seal(await upstream.text()));

    const response = new NextResponse(text, {
      status: upstream.status,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    });
    if (renewed) setSession(response, renewed);
    else if (upstream.status === 401) clearSession(response);
    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "Backend unavailable" },
      { status: 503 },
    );
  }
}

export { handle as GET, handle as POST, handle as PATCH, handle as DELETE };
