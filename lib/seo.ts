import type { Metadata } from "next";
import { SITE } from "./site";

export const absoluteUrl = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

export const categoryPath = (c: { collectionSlug?: string; slug: string }) =>
  `/categories/${c.collectionSlug}/${c.slug}`;

/** 1200x630 card used when a page has no image of its own. */
export const DEFAULT_OG_IMAGE = "/og.png";

export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  noIndex?: boolean;
}): Metadata {
  const images = [image || DEFAULT_OG_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, locale: "bn_BD", siteName: SITE.name, images },
    twitter: { card: "summary_large_image", title, description, images },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
