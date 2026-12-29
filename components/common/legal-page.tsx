import Link from "next/link";
import { Breadcrumbs } from "./breadcrumbs";
import { PageHeader } from "./page-header";

export function LegalPage({
  title,
  path,
  updated,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  sections: { heading: string; items: string[] }[];
}) {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Breadcrumbs items={[{ name: title, path }]} />
      <PageHeader title={title} description={`সর্বশেষ হালনাগাদ: ${updated}`} />
      {sections.map((section) => (
        <section key={section.heading} className="space-y-2">
          <h2 className="text-xl font-semibold">{section.heading}</h2>
          <ul className="list-disc space-y-1 pl-6 leading-8">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        কোনো প্রশ্ন থাকলে <Link href="/contact" className="text-primary underline underline-offset-4">যোগাযোগ পেজ</Link> দেখুন।
      </p>
    </article>
  );
}
