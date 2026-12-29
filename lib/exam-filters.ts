export const EXAM_TYPES = { live: "লাইভ পরীক্ষা", model_test: "মডেল টেস্ট", archive: "আর্কাইভ" } as const;
export const EXAM_LEVELS = { category: "ক্যাটাগরি ভিত্তিক", track: "ট্র্যাক ভিত্তিক", subject: "বিষয় ভিত্তিক", topic: "টপিক ভিত্তিক" } as const;

/** Keeps only values the backend accepts; anything else in the URL is ignored. */
export function examFilters(params: Record<string, string | string[] | undefined>) {
  const out: Record<string, string> = {};
  const text = (name: string) => (typeof params[name] === "string" ? (params[name] as string).trim() : "");

  const searchTerm = text("searchTerm").slice(0, 100);
  if (searchTerm) out.searchTerm = searchTerm;
  if (Object.hasOwn(EXAM_TYPES, text("examType"))) out.examType = text("examType");
  if (Object.hasOwn(EXAM_LEVELS, text("examLevel"))) out.examLevel = text("examLevel");
  for (const name of ["category", "track", "subject"]) {
    if (/^[a-f\d]{24}$/i.test(text(name))) out[name] = text(name);
  }
  return out;
}
