import "server-only";
import { notFound } from "next/navigation";
import type { ApiResponse, BlogCard, Blog, Category, PastExam, Subject, SubjectDoc, Topic } from "./types";

export const API_URL = process.env.API_URL ?? "http://localhost:8080/api/v1";

/** Proves to the backend that the call comes from this server. Server only. */
export const INTERNAL_HEADERS: Record<string, string> = process.env.INTERNAL_API_SECRET
  ? { "x-internal-secret": process.env.INTERNAL_API_SECRET }
  : {};

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function apiFetch<T>(path: string, revalidate = 300): Promise<ApiResponse<T>> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: INTERNAL_HEADERS,
    next: { revalidate },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new ApiError(res.status, `GET ${path} failed with ${res.status}`);
  return res.json();
}

/**
 * For lists: `null` means "could not load", so the page can still render.
 * A cached page (`keepStale`) throws instead while revalidating in production,
 * so Next keeps serving the last good copy and does not cache an empty one.
 */
export async function safeFetch<T>(path: string, keepStale = false): Promise<ApiResponse<T> | null> {
  try {
    return await apiFetch<T>(path);
  } catch (error) {
    const building = process.env.NEXT_PHASE === "phase-production-build";
    if (keepStale && !building && process.env.NODE_ENV === "production") throw error;
    console.error((error as Error).message);
    return null;
  }
}

/** For detail pages: a missing record is a real 404, anything else is a 500. */
async function fetchOr404<T>(path: string): Promise<T> {
  try {
    return (await apiFetch<T>(path)).data;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    throw error;
  }
}

const query = (params: Record<string, string | number | undefined>) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  return search.toString();
};

export const content = {
  subjects: (limit = 100) =>
    safeFetch<Subject[]>(`/subject/published?${query({ limit, sortBy: "sortOrder", sortOrder: "asc" })}`, true),
  /** The subjects an admin marked as featured, or the first ones when none are. */
  async featuredSubjects() {
    const list = (extra: Record<string, string>) =>
      safeFetch<Subject[]>(`/subject/published?${query({ ...extra, limit: 8, sortBy: "sortOrder", sortOrder: "asc" })}`, true);
    const featured = await list({ isFeatured: "true" });
    return featured?.data.length ? featured : list({});
  },
  async subject(slug: string) {
    const subject = await fetchOr404<SubjectDoc>(`/subject/${encodeURIComponent(slug)}/public`);
    // the API also returns drafts here
    if (subject.status !== "published") notFound();
    return subject;
  },
  topics: (subjectId: string) =>
    safeFetch<Topic[]>(`/topic/published?${query({ subjectIds: subjectId, limit: 100 })}`),
  // ponytail: one page of 100 categories; loop like allPastExams if there are ever more
  categories: () =>
    safeFetch<Category[]>(`/category/published?${query({ limit: 100, sortBy: "nameBn", sortOrder: "asc" })}`, true),
  /** A slug is only unique inside its collection, so both are needed. */
  async category(collection: string, slug: string) {
    const res = await content.categories();
    if (!res) throw new ApiError(503, "Could not load categories");
    return res.data.find((c) => c.collectionSlug === collection && c.slug === slug) ?? notFound();
  },
  pastExams: ({ searchTerm, ...params }: { page?: number; limit?: number; searchTerm?: string; categoryIds?: string }) =>
    safeFetch<PastExam[]>(`/past-exam/published?${query({ ...params, searchTerm })}`),
  pastExam: (slug: string) =>
    fetchOr404<PastExam & { status: string }>(`/past-exam/${encodeURIComponent(slug)}/public`),
  blogs: (params: { page?: number; limit?: number; searchTerm?: string; type?: string; category?: string }) =>
    safeFetch<BlogCard[]>(`/blogs/published?${query(params)}`),
  /** Every published paper, for the sitemap. The API returns at most 100 a page. */
  async allPastExams() {
    const all: PastExam[] = [];
    for (let page = 1, pages = 1; page <= pages; page++) {
      const res = await safeFetch<PastExam[]>(`/past-exam/published?${query({ page, limit: 100 })}`, true);
      if (!res) break;
      all.push(...res.data);
      pages = res.meta?.totalPages ?? 1;
    }
    return all;
  },
  blog: (slug: string) => fetchOr404<Blog>(`/blogs/${encodeURIComponent(slug)}/public`),
  featuredBlogs: () => safeFetch<BlogCard[]>("/blogs/featured?limit=3"),
  relatedBlogs: (slug: string) => safeFetch<BlogCard[]>(`/blogs/${encodeURIComponent(slug)}/related`),
  blogSitemap: () => safeFetch<{ slug: string; updatedAt: string }[]>("/blogs/sitemap", true),
};
