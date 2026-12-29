import { expect, test } from "bun:test";
import { examFilters } from "@/lib/exam-filters";

test("only values the backend accepts are passed on", () => {
  const id = "a".repeat(24);
  expect(examFilters({ searchTerm: "  bcs ", examType: "live", examLevel: "subject", category: id, page: "2" })).toEqual({
    searchTerm: "bcs",
    examType: "live",
    examLevel: "subject",
    category: id,
  });
  expect(examFilters({ examType: "toString", examLevel: "x", track: "1", subject: [id, id], searchTerm: " " })).toEqual({});
});
