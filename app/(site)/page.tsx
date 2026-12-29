import type { Metadata } from "next";
import Link from "next/link";
import { BlogGrid } from "@/components/cards/blog-grid";
import { PastExamGrid } from "@/components/cards/past-exam-grid";
import { SubjectGrid } from "@/components/cards/subject-grid";
import { JsonLd } from "@/components/common/json-ld";
import { Faq } from "@/components/home/faq";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { buttonVariants } from "@/components/ui/button";
import { content } from "@/lib/api/server";
import { bnNumber } from "@/lib/format";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/" } };
export const revalidate = 300;

const STEPS = [
  ["অ্যাকাউন্ট খুলুন", "নাম, ইমেইল ও মোবাইল নম্বর দিয়ে নিবন্ধন করে ইমেইলের কোডে যাচাই করুন।"],
  ["পরীক্ষা বেছে নিন", "মডেল টেস্ট, লাইভ পরীক্ষা অথবা নিজের মতো করে অনুশীলন বাছাই করুন।"],
  ["ফলাফল দেখে পড়ুন", "সমাধান ও ব্যাখ্যা দেখে দুর্বল বিষয়গুলোতে আরও সময় দিন।"],
];

function Section({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <div className="reveal flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Link href={href} className={buttonVariants({ variant: "link" })}>সব দেখুন</Link>
      </div>
      {children}
    </section>
  );
}

export default async function HomePage() {
  const [subjects, exams, posts] = await Promise.all([
    content.featuredSubjects(),
    content.pastExams({ limit: 6 }),
    content.blogs({ limit: 3 }),
  ]);

  return (
    <div className="space-y-24">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "Organization", name: SITE.name, alternateName: SITE.nameEn, url: SITE.url },
          { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "bn" },
        ]}
      />
      <Hero />

      <Features />

      <section aria-labelledby="steps" className="space-y-8">
        <h2 id="steps" className="reveal text-center text-3xl font-bold">শুরু করবেন যেভাবে</h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="reveal space-y-3 border-t-2 border-primary pt-5">
              <span aria-hidden="true" className="block text-5xl font-bold text-muted-foreground">
                {bnNumber(i + 1)}
              </span>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {!!subjects?.data.length && (
        <Section title="বিষয়সমূহ" href="/subjects"><SubjectGrid subjects={subjects.data} /></Section>
      )}
      {!!exams?.data.length && (
        <Section title="বিগত সালের প্রশ্ন" href="/question-bank"><PastExamGrid exams={exams.data} /></Section>
      )}
      {!!posts?.data.length && (
        <Section title="প্রস্তুতি গাইড ও খবর" href="/blog"><BlogGrid posts={posts.data} /></Section>
      )}

      <Faq />

      <section aria-labelledby="start" className="reveal space-y-5 rounded-3xl bg-primary px-4 py-16 text-center text-primary-foreground shadow-xl">
        <h2 id="start" className="text-2xl font-bold text-balance sm:text-3xl">আজ থেকেই প্রস্তুতি শুরু করুন</h2>
        <p>অ্যাকাউন্ট খুলে প্রথম অনুশীলন পরীক্ষাটি দিয়ে ফেলুন।</p>
        <Link href="/register" className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "h-12 rounded-full px-8 text-base")}>
          অ্যাকাউন্ট খুলুন
        </Link>
      </section>
    </div>
  );
}
