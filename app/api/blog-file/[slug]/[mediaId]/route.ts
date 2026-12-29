import { NextRequest, NextResponse } from "next/server";
import { API_URL } from "@/lib/api/server";
import { clientIpHeaders } from "@/lib/api/session";

/** Blog attachments. The browser cannot reach the backend, so the file comes through here. */
export async function GET(request: NextRequest, { params }: RouteContext<"/api/blog-file/[slug]/[mediaId]">) {
  const { slug, mediaId } = await params;
  if (!/^[a-f\d]{24}$/i.test(mediaId)) return new NextResponse(null, { status: 404 });

  const inline = request.nextUrl.searchParams.get("inline") === "true" ? "?inline=true" : "";
  const upstream = await fetch(
    `${API_URL}/blogs/${encodeURIComponent(slug)}/attachments/${mediaId}/download${inline}`,
    { headers: await clientIpHeaders(), redirect: "manual", cache: "no-store" },
  ).catch(() => null);
  if (!upstream) return new NextResponse(null, { status: 503 });

  // cloud storage answers with a short-lived signed link
  const location = upstream.headers.get("location");
  if (location) return NextResponse.redirect(location, 302);
  if (!upstream.ok) return new NextResponse(null, { status: upstream.status === 404 ? 404 : 502 });

  const headers = new Headers({ "cache-control": "no-store" });
  for (const name of ["content-type", "content-disposition", "content-length"]) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }
  return new NextResponse(upstream.body, { headers });
}
