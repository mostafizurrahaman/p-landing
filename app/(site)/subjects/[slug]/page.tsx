import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { content } from "@/lib/api/server";
import { textOnly } from "@/lib/html";
import { RichText } from "@/components/common/rich-text";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/subjects/[slug]">): Promise<Metadata> {
  const subject = await content.subject((await params).slug);
  return pageMetadata({
    title: subject.metaTitle || `${subject.nameBn} প্রস্তুতি ও MCQ অনুশীলন`,
    description:
      subject.metaDescription ||
      (subject.description && textOnly(subject.description).slice(0, 160)) ||
      `${subject.nameBn} (${subject.nameEn}) বিষয়ের টপিক, MCQ অনুশীলন ও মডেল টেস্ট।`,
    path: `/subjects/${subject.slug}`,
    image: subject.ogImage,
  });
}

export default async function SubjectPage({ params }: PageProps<"/subjects/[slug]">) {
  const subject = await content.subject((await params).slug);
  const topics = await content.topics(subject._id);

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { name: "বিষয়সমূহ", path: "/subjects" },
          { name: subject.nameBn, path: `/subjects/${subject.slug}` },
        ]}
      />
      <PageHeader
        title={`${subject.nameBn} প্রস্তুতি`}
        description={subject.nameEn}
        action={
          <Link href={`/dashboard/practice?subject=${subject._id}`} className={buttonVariants({ size: "lg" })}>
            অনুশীলন শুরু করুন
          </Link>
        }
      />
      {subject.description && <RichText html={subject.description} />}
      {!!topics?.data.length && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">{subject.nameBn} এর টপিকসমূহ</h2>
          <ul className="flex flex-wrap gap-2">
            {topics.data.map((topic) => (
              <li key={topic.topicId ?? topic._id}>
                <Badge variant="secondary">{topic.nameBn}</Badge>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
