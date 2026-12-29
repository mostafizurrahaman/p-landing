import type { Metadata } from "next";
import Image from "next/image";
import { permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { ViewCounter } from "@/components/common/view-counter";
import { BlogGrid } from "@/components/cards/blog-grid";
import { RichText } from "@/components/common/rich-text";
import { buttonVariants } from "@/components/ui/button";
import { content } from "@/lib/api/server";
import { bnDate, bnNumber } from "@/lib/format";
import { textOnly } from "@/lib/html";
import { pageMetadata } from "@/lib/seo";

async function load(slug: string) {
  const blog = await content.blog(slug);
  if (blog.redirectTo) permanentRedirect(`/blog/${blog.redirectTo}`);
  return blog;
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const blog = await load((await params).slug);
  const meta = pageMetadata({
    title: blog.seo?.metaTitle || blog.title,
    description: blog.seo?.metaDescription || blog.excerpt || textOnly(blog.content).slice(0, 160),
    path: blog.seo?.canonicalUrl || `/blog/${blog.slug}`,
    image: blog.seo?.ogImage || blog.coverImage,
    type: "article",
    noIndex: blog.seo?.noIndex,
  });
  return { ...meta, keywords: blog.seo?.keywords };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const blog = await load((await params).slug);
  const job = blog.jobInfo;
  const related = (await content.relatedBlogs(blog.slug))?.data ?? [];
  const optimisable = blog.coverImage && /^https:\/\/(res\.cloudinary\.com|[^/]+\.amazonaws\.com)\//.test(blog.coverImage);

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Breadcrumbs
        items={[
          { name: "ব্লগ", path: "/blog" },
          { name: blog.title, path: `/blog/${blog.slug}` },
        ]}
      />
      {blog.structuredData && <JsonLd data={blog.structuredData} />}
      <header className="space-y-2">
        <h1 className="text-3xl leading-tight font-bold">{blog.title}</h1>
        <p className="text-sm text-muted-foreground">
          {bnDate(blog.publishedAt)}
          {blog.readingTime ? ` · ${bnNumber(blog.readingTime)} মিনিটে পড়ুন` : ""}
        </p>
      </header>
      {optimisable && (
        <Image
          src={blog.coverImage!}
          alt={blog.coverAlt || blog.title}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 100vw, 768px"
          preload
          className="aspect-video w-full rounded-xl object-cover"
        />
      )}
      {job?.organization && (
        <dl className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2">
          {(
            [
              ["প্রতিষ্ঠান", job.organization],
              ["কর্মস্থল", job.location],
              ["পদসংখ্যা", job.totalVacancy && bnNumber(job.totalVacancy)],
              ["আবেদনের শেষ তারিখ", job.applicationDeadline && bnDate(job.applicationDeadline)],
            ] as const
          ).map(([label, value]) =>
            value ? (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ) : null,
          )}
          {job.applyLink && /^https?:\/\//.test(job.applyLink) && (
            <a href={job.applyLink} target="_blank" rel="noopener noreferrer nofollow" className={buttonVariants({ size: "lg" })}>
              আবেদন করুন
            </a>
          )}
        </dl>
      )}
      {!!blog.toc?.length && (
        <nav aria-label="সূচিপত্র" className="rounded-xl bg-muted p-4">
          <p className="font-semibold">সূচিপত্র</p>
          <ul className="mt-2 space-y-1">
            {blog.toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
                <a href={`#${item.id}`} className="text-muted-foreground hover:text-foreground">{item.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <RichText html={blog.content} />
      <ViewCounter slug={blog.slug} />
      {!!blog.attachments?.length && (
        <section className="space-y-3">
          <h2 className="text-2xl font-bold">ডাউনলোড</h2>
          <ul className="space-y-2">
            {blog.attachments.map((file) => {
              const href = `/api/blog-file/${encodeURIComponent(blog.slug)}/${file.id}`;
              return (
                <li key={file.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3">
                  <span className="font-medium">{file.title} (PDF)</span>
                  <span className="flex gap-2">
                    <a href={`${href}?inline=true`} target="_blank" rel="noopener" className={buttonVariants({ variant: "outline", size: "sm" })}>পড়ুন</a>
                    <a href={href} className={buttonVariants({ size: "sm" })}>ডাউনলোড</a>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {!!blog.faqs?.length && (
        <section className="space-y-3">
          <h2 className="text-2xl font-bold">সাধারণ জিজ্ঞাসা</h2>
          {blog.faqs.map((faq) => (
            <details key={faq.question} className="rounded-lg border border-border p-4">
              <summary className="cursor-pointer font-medium">{faq.question}</summary>
              <p className="mt-2 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </section>
      )}
      {!!related.length && (
        <section className="space-y-3">
          <h2 className="text-2xl font-bold">আরও পড়ুন</h2>
          <BlogGrid posts={related.slice(0, 3)} />
        </section>
      )}
    </article>
  );
}
