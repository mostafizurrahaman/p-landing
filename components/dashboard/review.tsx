"use client";

import { QueryState } from "@/components/common/query-state";
import { PageHeader } from "@/components/common/page-header";
import { RichText } from "@/components/common/rich-text";
import { Badge } from "@/components/ui/badge";
import type { Review, ReviewQuestion } from "@/lib/api/types";
import { useReviewQuery } from "@/lib/api/learning.api";
import { bnNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { optionHtml } from "@/lib/html";
import { AddBookmarkButton } from "./bookmark-buttons";
import { QuestionCard } from "./question-card";
import { StatCard } from "./stat-card";

function UserAnswerView({ q }: { q: ReviewQuestion }) {
  const { userAnswer: answer, version } = q;
  if (answer === null || answer === undefined) return <p>উত্তর দেওয়া হয়নি</p>;
  const option = (id: string) => version?.options?.find((o) => o._id === id)?.content ?? "";
  const shown = (id: string) => optionHtml(option(id));
  const items = (Array.isArray(answer) ? answer : [answer]).map((a) => {
    if (typeof a !== "string") return { left: a.left, right: a.right };
    return { left: version?.options?.length ? shown(a) : a };
  });
  return <RichList items={items} />;
}

/** Editor HTML values, one per row; a matching pair is shown as left → right. */
function RichList({ items }: { items: { left: string; right?: string }[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item, i) => (
        <li key={i} className="flex flex-wrap items-center gap-2">
          <RichText html={item.left} />
          {item.right !== undefined && (
            <>
              <span aria-hidden>→</span>
              <RichText html={item.right} />
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

function Solution({ q }: { q: ReviewQuestion }) {
  const v = q.version;
  if (!v) return null;
  if (v.options?.length) {
    return (
      <ul className="space-y-2">
        {v.options.map((o) => (
          <li key={o._id} className={cn("flex items-start justify-between gap-2 rounded-lg border p-3", o.isCorrect ? "border-primary bg-accent" : "border-border")}>
            <RichText html={optionHtml(o.content)} />
            {o.isCorrect && <Badge>সঠিক</Badge>}
          </li>
        ))}
      </ul>
    );
  }
  // accepted answers are plain text, the rest is editor HTML
  if (v.acceptedAnswers) return <p>সঠিক উত্তর: <strong>{v.acceptedAnswers.join(", ")}</strong></p>;
  const items =
    v.pairs ??
    [...(v.orderingItems ?? [])].sort((a, b) => a.correctOrder - b.correctOrder).map((i) => ({ left: i.text }));
  return (
    <div>
      <p className="font-semibold">সঠিক উত্তর:</p>
      <RichList items={items} />
    </div>
  );
}

export function ReviewView({ attemptId }: { attemptId: string }) {
  const query = useReviewQuery(attemptId);
  return (
    <QueryState query={query}>
      {({ result, questions }) => (
        <>
          <PageHeader title="ফলাফল ও সমাধান" />
          {result && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatCard label="প্রাপ্ত নম্বর" value={bnNumber(result.finalScore)} />
              <StatCard label="সঠিক" value={bnNumber(result.correctCount)} />
              <StatCard label="ভুল" value={bnNumber(result.wrongCount)} />
              <StatCard label="বাদ" value={bnNumber(result.totalSkipped)} />
            </div>
          )}
          {questions.map((q, i) => (
            <QuestionCard
              key={q.mappingId}
              number={i + 1}
              stem={q.version?.stem ?? ""}
              passage={q.passage}
              badge={
                <Badge variant={q.isCorrect ? "default" : "destructive"}>
                  {!q.isAnswered ? "বাদ" : q.isCorrect ? "সঠিক" : "ভুল"}
                </Badge>
              }
            >
              <div className="text-sm text-muted-foreground">
                <p>আপনার উত্তর:</p>
                <UserAnswerView q={q} />
              </div>
              <Solution q={q} />
              {q.version?.explanation && (
                <div className="rounded-lg bg-muted p-3">
                  <p className="font-semibold">ব্যাখ্যা</p>
                  <RichText html={q.version.explanation} />
                </div>
              )}
              <AddBookmarkButton questionId={q.questionId} />
            </QuestionCard>
          ))}
        </>
      )}
    </QueryState>
  );
}
