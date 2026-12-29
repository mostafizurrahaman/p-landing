import type { ReactNode } from "react";
import { BookOpen, ClipboardCheck, LineChart, Trophy, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { bnNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

function Feature({ icon: Icon, title, text, className, children }: {
  icon: LucideIcon;
  title: string;
  text: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card className={cn("reveal group/feature rounded-2xl transition hover:shadow-lg motion-safe:hover:-translate-y-1", className)}>
      <CardContent className="flex h-full flex-col gap-3 p-6">
        <span className="flex size-11 items-center justify-center rounded-xl bg-muted transition-colors group-hover/feature:bg-primary group-hover/feature:text-primary-foreground">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm leading-6 text-muted-foreground">{text}</p>
        {/* decoration only: a picture of the feature, not real data */}
        <div aria-hidden="true" className="mt-auto pt-3">{children}</div>
      </CardContent>
    </Card>
  );
}

const Bar = ({ width }: { width: string }) => (
  <div className="h-2 overflow-hidden rounded-full bg-muted">
    <div className={cn("h-full rounded-full bg-primary", width)} />
  </div>
);

export function Features() {
  return (
    <section aria-labelledby="features" className="space-y-8">
      <div className="reveal space-y-2 text-center">
        <h2 id="features" className="text-3xl font-bold">যা যা পাবেন</h2>
        <p className="text-muted-foreground">প্রস্তুতির জন্য দরকারি সবকিছু এক জায়গায়।</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Feature className="md:col-span-2" icon={BookOpen} title="বিষয়ভিত্তিক অনুশীলন" text="পছন্দের বিষয় বেছে নিজের মতো করে পরীক্ষা দিন।">
          <div className="flex flex-wrap gap-2">
            {["বাংলা", "ইংরেজি", "গণিত", "সাধারণ জ্ঞান", "বিজ্ঞান"].map((subject) => (
              <span key={subject} className="rounded-full border border-border px-3 py-1 text-sm">{subject}</span>
            ))}
          </div>
        </Feature>
        <Feature icon={ClipboardCheck} title="মডেল টেস্ট ও লাইভ পরীক্ষা" text="আসল পরীক্ষার মতো সময় ধরে নেগেটিভ মার্কিংসহ যাচাই করুন।">
          <p className="rounded-xl bg-muted py-3 text-center text-3xl font-bold tabular-nums">৩০:০০</p>
        </Feature>
        <Feature icon={LineChart} title="দুর্বলতা বিশ্লেষণ" text="কোন বিষয়ে আরও পড়তে হবে তা সহজেই জেনে নিন।">
          <div className="space-y-2">
            <Bar width="w-4/5" />
            <Bar width="w-2/5" />
            <Bar width="w-3/5" />
          </div>
        </Feature>
        <Feature className="md:col-span-2" icon={Trophy} title="মেধাতালিকা" text="অন্য পরীক্ষার্থীদের সাথে নিজের অবস্থান তুলনা করুন।">
          <ul className="space-y-2">
            {["w-11/12", "w-3/4", "w-7/12"].map((width, i) => (
              <li key={width} className="flex items-center gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">{bnNumber(i + 1)}</span>
                <div className="flex-1"><Bar width={width} /></div>
              </li>
            ))}
          </ul>
        </Feature>
      </div>
    </section>
  );
}
