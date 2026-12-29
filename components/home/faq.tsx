import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/common/json-ld";

// Only say what the app really does.
const FAQ = [
  {
    q: "প্রস্তুতিতে কোন কোন পরীক্ষার প্রস্তুতি নেওয়া যায়?",
    a: "বিসিএস, ব্যাংক জব, প্রাথমিক শিক্ষক নিয়োগসহ বিভিন্ন সরকারি চাকরির পরীক্ষার প্রস্তুতি নেওয়া যায়।",
  },
  {
    q: "পরীক্ষা দিতে কি অ্যাকাউন্ট লাগে?",
    a: "হ্যাঁ। ইমেইল ও মোবাইল নম্বর দিয়ে অ্যাকাউন্ট খুলে ইমেইলে পাওয়া কোড দিয়ে যাচাই করলেই পরীক্ষা দেওয়া যায়।",
  },
  {
    q: "নেগেটিভ মার্কিং আছে?",
    a: "পরীক্ষা অনুযায়ী নেগেটিভ মার্কিং থাকতে পারে। আসল পরীক্ষার মতো সময় ধরে উত্তর দিতে হয়।",
  },
  {
    q: "নিজের পছন্দমতো অনুশীলন করা যায়?",
    a: "যায়। বিষয় বা ক্যাটাগরি, প্রশ্নের সংখ্যা ও সময় বেছে নিজের অনুশীলন পরীক্ষা তৈরি করতে পারবেন।",
  },
  {
    q: "মোবাইল থেকে ব্যবহার করা যাবে?",
    a: "যাবে। মোবাইল, ট্যাব ও কম্পিউটারের ব্রাউজার থেকে ব্যবহার করা যায়।",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq" className="reveal mx-auto max-w-3xl space-y-4">
      <h2 id="faq" className="text-center text-2xl font-bold">সাধারণ জিজ্ঞাসা</h2>
      <div className="space-y-2">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="group rounded-xl border border-border bg-card px-4 text-card-foreground">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 font-medium [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-4 text-muted-foreground motion-safe:animate-in motion-safe:fade-in">{a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
    </section>
  );
}
