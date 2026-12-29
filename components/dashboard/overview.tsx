import Link from "next/link";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/states";
import { buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { MasteryOverview, Me, MyResult } from "@/lib/api/types";
import { userFetch } from "@/lib/api/user-server";
import { bnNumber } from "@/lib/format";
import { LoadError } from "./load-error";
import { OngoingAttempts } from "./ongoing-attempts";
import { ResultList } from "./result-list";
import { StatCard } from "./stat-card";

export async function Overview() {
  const [me, mastery, results] = await Promise.all([
    userFetch<Me>("/user/me"),
    userFetch<MasteryOverview>("/user-mastery/overview"),
    userFetch<MyResult[]>("/exam-results/my-results?page=1&limit=5"),
  ]);

  return (
    <>
      <PageHeader
        title={me.data ? `স্বাগতম, ${me.data.name}` : "স্বাগতম"}
        description="আপনার প্রস্তুতির অগ্রগতি"
        action={<Link href="/dashboard/practice" className={buttonVariants({ size: "lg" })}>অনুশীলন শুরু</Link>}
      />
      <OngoingAttempts />
      {!mastery.data ? (
        <LoadError message={mastery.error!} />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="উত্তর দেওয়া প্রশ্ন" value={bnNumber(mastery.data.overview.totalQuestionsAttempted)} />
            <StatCard label="সঠিক" value={bnNumber(mastery.data.overview.totalCorrect)} />
            <StatCard label="ভুল" value={bnNumber(mastery.data.overview.totalWrong)} />
            <StatCard label="নির্ভুলতা" value={`${bnNumber(mastery.data.overview.overallAccuracyPercentage)}%`} />
          </div>
          {!!mastery.data.subjectBreakdown.length && (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold">বিষয়ভিত্তিক অবস্থা</h2>
              {mastery.data.subjectBreakdown.map((s) => (
                <div key={s._id} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{s.name ?? "বিষয়"}</span>
                    <span className="text-muted-foreground">{bnNumber(s.accuracyPercentage)}%</span>
                  </div>
                  <Progress value={s.accuracyPercentage} aria-label={s.name ?? "বিষয়"} />
                </div>
              ))}
            </section>
          )}
        </>
      )}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">সাম্প্রতিক ফলাফল</h2>
        {!results.data ? (
          <LoadError message={results.error!} />
        ) : results.data.length ? (
          <ResultList results={results.data} />
        ) : (
          <EmptyState title="এখনো কোনো পরীক্ষা দেননি" />
        )}
      </section>
    </>
  );
}
