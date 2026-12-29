import { expect, mock, test } from "bun:test";
import { NextRequest } from "next/server";

// throws outside Next's server build
mock.module("server-only", () => ({}));
const { GET, POST } = await import("@/app/api/proxy/[...path]/route");
const { proxy } = await import("@/proxy");

const call = (handler: typeof GET, path: string, init?: ConstructorParameters<typeof NextRequest>[1]) =>
  handler(new NextRequest(`http://localhost:3000/api/proxy/${path}`, init), {
    params: Promise.resolve({ path: path.split("/") }),
  });

test("admin and token routes are not reachable from the browser", async () => {
  for (const path of ["auth/login", "auth/refresh-token", "user/all", "exams/all/../../user/all"]) {
    expect((await call(GET, path)).status).toBe(404);
  }
});

test("cross-site writes are refused", async () => {
  const res = await call(POST, "bookmarks", {
    method: "POST",
    headers: { origin: "https://evil.example", host: "localhost:3000" },
  });
  expect(res.status).toBe(403);
});

test("signed-out visitors are sent to login and back again", async () => {
  const res = await proxy(new NextRequest("http://localhost:3000/dashboard/exams"));
  expect(res.headers.get("location")).toBe("http://localhost:3000/login?next=%2Fdashboard%2Fexams");
});
