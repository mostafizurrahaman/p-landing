import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { MyResult } from "@/lib/api/types";
import { bnDateTime, bnNumber } from "@/lib/format";

export function ResultList({ results }: { results: MyResult[] }) {
  return (
    <ul className="space-y-3">
      {results.map((r) => (
        <li key={r._id}>
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{r.isSelfPractice ? "নিজে অনুশীলন" : r.exam?.title ?? "পরীক্ষা"}</p>
                <p className="text-sm text-muted-foreground">{bnDateTime(r.createdAt)}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">{bnNumber(r.scorecard.finalScore)} ({bnNumber(r.scorecard.percentage)}%)</span>
                <Badge variant={r.scorecard.isPassed ? "default" : "destructive"}>{r.scorecard.isPassed ? "উত্তীর্ণ" : "অনুত্তীর্ণ"}</Badge>
                <Link href={`/dashboard/results/${r.attemptId}`} className={buttonVariants({ variant: "outline", size: "sm" })}>সমাধান</Link>
              </div>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
