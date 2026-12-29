import type { Metadata } from "next";
import { PastExamGrid } from "@/components/cards/past-exam-grid";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { PageHeader } from "@/components/common/page-header";
import { LinkPager } from "@/components/common/pager";
import { RichText } from "@/components/common/rich-text";
import { EmptyState, ErrorState } from "@/components/common/states";
import { content } from "@/lib/api/server";
import { textOnly } from "@/lib/html";
import { pageNumber } from "@/lib/params";
import { categoryPath, pageMetadata } from "@/lib/seo";

type Props = PageProps<"/categories/[collection]/[slug]">;

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { collection, slug } = await params;
  const category = await content.category(collection, slug);
  const n = pageNumber((await searchParams).page);
  const title = category.metaTitle || `${category.nameBn} প্রস্তুতি ও বিগত সালের প্রশ্ন`;
  return pageMetadata({
    title: n > 1 ? `${title} — পৃষ্ঠা ${n}` : title,
    description:
      category.metaDescription ||
      (category.description && textOnly(category.description).slice(0, 160)) ||
      `${category.nameBn} পরীক্ষার বিগত সালের প্রশ্নপত্র ও প্রস্তুতি।`,
    path: n > 1 ? `${categoryPath(category)}?page=${n}` : categoryPath(category),
    image: category.ogImage,
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { collection, slug } = await params;
  const category = await content.category(collection, slug);
  const current = pageNumber((await searchParams).page);
  const res = await content.pastExams({ categoryIds: category.categoryId, page: current, limit: 12 });
  const path = categoryPath(category);

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { name: "ক্যাটাগরি", path: "/categories" },
          { name: category.nameBn, path },
        ]}
      />
      <PageHeader title={`${category.nameBn} প্রস্তুতি`} description={category.collectionName} />
      {category.description && <RichText html={category.description} />}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{category.nameBn} এর বিগত সালের প্রশ্ন</h2>
        {!res ? (
          <ErrorState />
        ) : res.data.length === 0 ? (
          <EmptyState title="এখনো কোনো প্রশ্নপত্র যোগ করা হয়নি" />
        ) : (
          <>
            <PastExamGrid exams={res.data} />
            <LinkPager
              page={current}
              totalPages={res.meta?.totalPages ?? 1}
              hrefFor={(p) => (p > 1 ? `${path}?page=${p}` : path)}
            />
          </>
        )}
      </section>
    </div>
  );
}
