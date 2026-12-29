import { NextResponse } from "next/server";
import { API_URL } from "@/lib/api/server";
import { clientIpHeaders, isSameOrigin, setSession } from "@/lib/api/session";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  }
  try {
    const upstream = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "content-type": "application/json", ...(await clientIpHeaders()) },
      body: await request.text(),
      cache: "no-store",
    });
    const json = await upstream.json();
    if (!upstream.ok) {
      return NextResponse.json({ success: false, message: json.message }, { status: upstream.status });
    }
    const response = NextResponse.json({ success: true, data: { role: json.data.role } });
    setSession(response, json.data);
    return response;
  } catch {
    return NextResponse.json({ success: false, message: "Backend unavailable" }, { status: 503 });
  }
}
