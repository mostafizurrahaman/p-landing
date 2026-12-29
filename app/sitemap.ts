import type { MetadataRoute } from "next";
import { content } from "@/lib/api/server";
import { absoluteUrl, categoryPath } from "@/lib/seo";
import { hasContact } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [subjects, exams, blogs, categories] = await Promise.all([
    content.subjects(),
    content.allPastExams(),
    content.blogSitemap(),
    content.categories(),
  ]);

  return [
    ...["/", "/categories", "/subjects", "/question-bank", "/blog", "/job-circulars"].map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "daily" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...["/privacy", "/terms", ...(hasContact ? ["/contact"] : [])].map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...(categories?.data ?? []).map((c) => ({
      url: absoluteUrl(categoryPath(c)),
      lastModified: c.updatedAt,
    })),
    ...(subjects?.data ?? []).map((s) => ({
      url: absoluteUrl(`/subjects/${s.slug}`),
      lastModified: s.updatedAt,
    })),
    ...exams.map((e) => ({
      url: absoluteUrl(`/question-bank/${e.slug}`),
      lastModified: e.updatedAt,
    })),
    ...(blogs?.data ?? []).map((b) => ({
      url: absoluteUrl(`/blog/${b.slug}`),
      lastModified: b.updatedAt,
    })),
  ];
}
