import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { PageHeader } from "@/components/common/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { content } from "@/lib/api/server";
import { bnDigits, bnNumber } from "@/lib/format";
import { textOnly } from "@/lib/html";
import { RichText } from "@/components/common/rich-text";
import { pageMetadata } from "@/lib/seo";

async function load(slug: string) {
  const exam = await content.pastExam(slug);
  if (exam.status !== "published") notFound();
  return exam;
}

export async function generateMetadata({ params }: PageProps<"/question-bank/[slug]">): Promise<Metadata> {
  const exam = await load((await params).slug);
  return pageMetadata({
    title: `${exam.nameBn} (${bnDigits(exam.year)}) প্রশ্ন`,
    description:
      (exam.description && textOnly(exam.description).slice(0, 160)) ||
      `${exam.nameBn} — ${bnDigits(exam.year)} সালের প্রশ্নপত্র, মোট ${bnNumber(exam.totalQuestions)}টি প্রশ্ন।`,
    path: `/question-bank/${exam.slug}`,
  });
}

export default async function PastExamPage({ params }: PageProps<"/question-bank/[slug]">) {
  const exam = await load((await params).slug);
  const facts = [
    ["সাল", bnDigits(exam.year)],
    ["মোট প্রশ্ন", bnNumber(exam.totalQuestions)],
    ["ক্যাটাগরি", exam.categoryNameBn ?? "—"],
    ["ট্র্যাক", exam.trackNameBn ?? "—"],
  ];

  return (
    <article className="space-y-6">
      <Breadcrumbs
        items={[
          { name: "প্রশ্নব্যাংক", path: "/question-bank" },
          { name: exam.nameBn, path: `/question-bank/${exam.slug}` },
        ]}
      />
      <PageHeader title={exam.nameBn} description={exam.nameEn} />
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {facts.map(([label, value]) => (
          <Card key={label}>
            <CardContent>
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-xl font-semibold">{value}</dd>
            </CardContent>
          </Card>
        ))}
      </dl>
      {exam.description && <RichText html={exam.description} />}
      <Link href="/dashboard/exams" className={buttonVariants({ size: "lg" })}>পরীক্ষা দিন</Link>
    </article>
  );
}
