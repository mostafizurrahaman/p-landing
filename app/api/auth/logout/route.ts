import { NextResponse } from "next/server";
import { clearSession, isSameOrigin } from "@/lib/api/session";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 });
  }
  const response = NextResponse.json({ success: true });
  clearSession(response);
  return response;
}
