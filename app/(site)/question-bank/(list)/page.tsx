import type { Metadata } from "next";
import { PastExamGrid } from "@/components/cards/past-exam-grid";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { PageHeader } from "@/components/common/page-header";
import { LinkPager } from "@/components/common/pager";
import { EmptyState, ErrorState } from "@/components/common/states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { content } from "@/lib/api/server";
import { pageNumber } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

const description = "বিসিএস, ব্যাংক ও সরকারি চাকরির বিগত সালের প্রশ্নপত্র।";

export async function generateMetadata({ searchParams }: PageProps<"/question-bank">): Promise<Metadata> {
  const { page, q } = await searchParams;
  const n = pageNumber(page);
  return pageMetadata({
    title: n > 1 ? `প্রশ্নব্যাংক — পৃষ্ঠা ${n}` : "বিগত সালের প্রশ্নব্যাংক",
    description,
    path: n > 1 ? `/question-bank?page=${n}` : "/question-bank",
    noIndex: Boolean(q),
  });
}

export default async function QuestionBankPage({ searchParams }: PageProps<"/question-bank">) {
  const { page, q } = await searchParams;
  const current = pageNumber(page);
  const searchTerm = typeof q === "string" ? q.trim().slice(0, 100) : "";
  const res = await content.pastExams({ page: current, limit: 12, searchTerm });

  const hrefFor = (p: number) => {
    const search = new URLSearchParams();
    if (searchTerm) search.set("q", searchTerm);
    if (p > 1) search.set("page", String(p));
    return search.size ? `/question-bank?${search}` : "/question-bank";
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ name: "প্রশ্নব্যাংক", path: "/question-bank" }]} />
      <PageHeader title="বিগত সালের প্রশ্নব্যাংক" description={description} />
      <form role="search" action="/question-bank" className="flex max-w-md gap-2">
        <Input type="search" name="q" defaultValue={searchTerm} aria-label="প্রশ্নপত্র খুঁজুন" placeholder="পরীক্ষার নাম লিখুন..." />
        <Button type="submit">খুঁজুন</Button>
      </form>
      {!res ? (
        <ErrorState />
      ) : res.data.length === 0 ? (
        <EmptyState title="কোনো প্রশ্নপত্র পাওয়া যায়নি" />
      ) : (
        <>
          <PastExamGrid exams={res.data} />
          <LinkPager page={current} totalPages={res.meta?.totalPages ?? 1} hrefFor={hrefFor} />
        </>
      )}
    </div>
  );
}
