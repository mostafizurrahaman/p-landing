import type { Metadata } from "next";
import { BlogGrid } from "@/components/cards/blog-grid";
import { BlogListing } from "@/components/cards/blog-listing";
import { content } from "@/lib/api/server";
import { pageNumber } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

const description = "সরকারি চাকরির প্রস্তুতির কৌশল, সাজেশন, সিলেবাস ও গাইড।";

export async function generateMetadata({ searchParams }: PageProps<"/blog">): Promise<Metadata> {
  const page = pageNumber((await searchParams).page);
  return pageMetadata({
    title: page > 1 ? `ব্লগ — পৃষ্ঠা ${page}` : "প্রস্তুতি গাইড ও ব্লগ",
    description,
    path: page > 1 ? `/blog?page=${page}` : "/blog",
  });
}

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  const page = pageNumber((await searchParams).page);
  const featured = page === 1 ? ((await content.featuredBlogs())?.data ?? []) : [];
  return (
    <div className="space-y-12">
      <BlogListing title="ব্লগ" description={description} path="/blog" page={page} />
      {!!featured.length && (
        <section className="mx-auto w-full max-w-6xl space-y-4 px-4">
          <h2 className="text-2xl font-bold">নির্বাচিত লেখা</h2>
          <BlogGrid posts={featured} />
        </section>
      )}
    </div>
  );
}
