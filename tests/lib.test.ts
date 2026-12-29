import { describe, expect, test } from "bun:test";
import { safeNext } from "@/lib/auth-flow";
import { banglaMessage, errorMessage } from "@/lib/errors";
import { bnDigits, bnDuration } from "@/lib/format";
import { cleanHtml, optionHtml, textOnly } from "@/lib/html";
import { pageNumber } from "@/lib/params";
import { categoryPath, DEFAULT_OG_IMAGE, pageMetadata } from "@/lib/seo";

describe("safeNext", () => {
  test("keeps same-site paths", () => expect(safeNext("/dashboard/exams")).toBe("/dashboard/exams"));
  test("rejects other sites", () => {
    for (const next of ["https://evil.example", "//evil.example", "/\\evil.example", null]) {
      expect(safeNext(next)).toBe("/dashboard");
    }
  });
});

describe("html", () => {
  test("drops scripts, event handlers and javascript links", () => {
    const out = cleanHtml('<p onclick="x()">a<script>x()</script><a href="javascript:x()">b</a></p>');
    expect(out).toBe("<p>a<a>b</a></p>");
  });
  test("only known video hosts may be embedded", () => {
    expect(cleanHtml('<iframe src="https://evil.example/x"></iframe>')).not.toContain("evil");
  });
  test("textOnly keeps words apart", () => expect(textOnly("<p>one</p><p>two</p>")).toBe("one two"));
  test("true/false options read in Bangla", () => {
    expect(optionHtml("<p>True</p>")).toBe("সত্য");
    expect(optionHtml("false")).toBe("মিথ্যা");
    expect(optionHtml("<p>Dhaka</p>")).toBe("<p>Dhaka</p>");
  });
});

describe("format and params", () => {
  test("Bangla digits and clock", () => {
    expect(bnDigits(2026)).toBe("২০২৬");
    expect(bnDuration(65)).toBe("০১:০৫");
    expect(bnDuration(-5)).toBe("০০:০০");
  });
  test("bad page numbers become 1", () => {
    for (const value of [undefined, "0", "-2", "1.5", "abc", "99999"]) expect(pageNumber(value)).toBe(1);
    expect(pageNumber("3")).toBe(3);
  });
});

describe("error messages", () => {
  test("known backend message, then status, then a fallback", () => {
    expect(errorMessage({ status: 400, data: { message: "Credential not matched" } })).toContain("পাসওয়ার্ড");
    expect(banglaMessage(429)).toContain("অনুরোধ");
    expect(banglaMessage(418, "something internal")).not.toContain("internal");
  });
});

describe("seo", () => {
  test("pages without their own image use the default card", () => {
    const meta = pageMetadata({ title: "t", description: "d", path: "/x" });
    expect(meta.openGraph?.images).toEqual([DEFAULT_OG_IMAGE]);
    expect(meta.alternates?.canonical).toBe("/x");
  });
  test("category URLs include the collection", () => {
    expect(categoryPath({ collectionSlug: "jobs", slug: "bcs" })).toBe("/categories/jobs/bcs");
  });
});
