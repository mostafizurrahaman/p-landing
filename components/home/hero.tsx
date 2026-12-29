import Link from "next/link";
import { ArrowRight, CheckCircle2, Timer } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const enter = "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-700 fill-mode-both";
const OPTIONS = ["চট্টগ্রাম", "ঢাকা", "রাজশাহী", "খুলনা"];

/** A picture of the exam screen; hidden from screen readers because it is not real content. */
function SampleQuestion() {
  return (
    <div aria-hidden="true" className={cn("mx-auto w-full max-w-sm delay-300", enter)}>
      <Card className="float shadow-xl">
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>প্রশ্ন ৭ / ২০</span>
            <span className="flex items-center gap-1"><Timer className="size-4 motion-safe:animate-pulse" /> ১২:৪৫</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/3 rounded-full bg-primary motion-safe:animate-in motion-safe:slide-in-from-left-full delay-700 duration-1000 fill-mode-both" />
          </div>
          <p className="text-base font-semibold">বাংলাদেশের রাজধানী কোনটি?</p>
          <ul className="space-y-2">
            {OPTIONS.map((option) => (
              <li
                key={option}
                className={cn(
                  "flex items-center justify-between rounded-lg border border-border px-3 py-2",
                  option === "ঢাকা" && "border-primary bg-accent font-medium text-accent-foreground",
                )}
              >
                {option}
                {option === "ঢাকা" && (
                  <CheckCircle2 className="size-4 motion-safe:animate-in motion-safe:zoom-in delay-1000 duration-500 fill-mode-both" />
                )}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

const TRACKS = ["বিসিএস", "ব্যাংক জব", "প্রাথমিক শিক্ষক নিয়োগ", "অন্যান্য সরকারি চাকরি"];

export function Hero() {
  return (
    <section className="relative isolate space-y-12 pt-8 lg:pt-16">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute -inset-x-4 -top-8 -z-10 h-[36rem]" />
      <div className="mx-auto max-w-4xl space-y-6 text-center">
        <p className={cn("mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-card-foreground shadow-xs", enter)}>
          <span aria-hidden="true" className="size-2 rounded-full bg-primary motion-safe:animate-pulse" />
          বাংলায় চাকরির প্রস্তুতি
        </p>
        {/* slides without fading, so the largest text paints at once */}
        <h1 className="text-4xl leading-tight font-bold text-balance motion-safe:animate-in motion-safe:slide-in-from-bottom-4 duration-700 sm:text-6xl sm:leading-tight">
          {SITE.tagline}
        </h1>
        <p className={cn("mx-auto max-w-2xl text-lg leading-8 text-muted-foreground delay-150", enter)}>{SITE.description}</p>
        <div className={cn("flex flex-col justify-center gap-3 delay-300 sm:flex-row", enter)}>
          <Link href="/register" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-7 text-base shadow-lg")}>
            বিনামূল্যে শুরু করুন
            <ArrowRight aria-hidden="true" className="transition-transform group-hover/button:translate-x-1" />
          </Link>
          <Link href="/question-bank" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-12 rounded-full px-7 text-base")}>
            প্রশ্নব্যাংক দেখুন
          </Link>
        </div>
        <ul aria-label="যেসব পরীক্ষার প্রস্তুতি" className={cn("flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground delay-500", enter)}>
          {TRACKS.map((track) => (
            <li key={track} className="flex items-center gap-1.5">
              <CheckCircle2 aria-hidden="true" className="size-4" />
              {track}
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-muted p-3 sm:p-8">
        <SampleQuestion />
      </div>
    </section>
  );
}
