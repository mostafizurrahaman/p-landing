"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Spinner } from "@/components/common/loader";
import { QueryState } from "@/components/common/query-state";
import { EmptyState } from "@/components/common/states";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAttemptQuery, useLogTabSwitchMutation, useSubmitExamMutation, useSyncAnswerMutation } from "@/lib/api/learning.api";
import type { AttemptQuestion, UserAnswer } from "@/lib/api/types";
import { errorMessage } from "@/lib/errors";
import { bnDuration, bnNumber } from "@/lib/format";
import { AnswerInput } from "./answer-input";
import { QuestionCard } from "./question-card";

export function ExamPlayer({ attemptId }: { attemptId: string }) {
  const query = useAttemptQuery(attemptId);
  return (
    <QueryState query={query}>
      {(attempt) =>
        attempt.isExpired || !attempt.questions || !attempt.expiresAt ? (
          <EmptyState title="এই পরীক্ষাটি শেষ হয়ে গেছে">
            <Link href={`/dashboard/results/${attemptId}`} className={buttonVariants()}>ফলাফল দেখুন</Link>
          </EmptyState>
        ) : (
          <Running attemptId={attemptId} expiresAt={attempt.expiresAt} questions={attempt.questions} />
        )
      }
    </QueryState>
  );
}

type Answer = { value: UserAnswer; marked: boolean };

function Running({ attemptId, expiresAt, questions }: { attemptId: string; expiresAt: string; questions: AttemptQuestion[] }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, Answer>>(() =>
    Object.fromEntries(questions.map((q) => [q.mappingId, { value: q.userAnswer, marked: q.isMarkedForReview }])),
  );
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [unsaved, setUnsaved] = useState<ReadonlySet<string>>(new Set());
  const [sync] = useSyncAnswerMutation();
  const [submit, { isLoading: submitting }] = useSubmitExamMutation();
  const [logTabSwitch] = useLogTabSwitchMutation();

  /** Saves run one after another, so an older answer can never overwrite a newer one. */
  const queue = useRef<Promise<void>>(Promise.resolve());
  const latest = useRef(answers);
  const finished = useRef(false);

  const save = useCallback(
    (question: AttemptQuestion) => {
      queue.current = queue.current.then(async () => {
        const answer = latest.current[question.mappingId]!;
        const result = await sync({
          attemptId,
          mappingId: question.mappingId,
          questionType: question.questionType,
          userAnswer: answer.value,
          isMarkedForReview: answer.marked,
        });
        setUnsaved((current) => {
          const next = new Set(current);
          if (result.error) next.add(question.mappingId);
          else next.delete(question.mappingId);
          return next;
        });
        if (result.error) toast.error(`উত্তর সেভ হয়নি। ${errorMessage(result.error)}`, { id: "sync" });
      });
      return queue.current;
    },
    [attemptId, sync],
  );

  const update = (question: AttemptQuestion, patch: Partial<Answer>) => {
    const next = { ...latest.current, [question.mappingId]: { ...latest.current[question.mappingId]!, ...patch } };
    latest.current = next;
    setAnswers(next);
    void save(question);
  };

  const finish = useCallback(async () => {
    if (finished.current) return;
    finished.current = true;
    await queue.current;
    const result = await submit(attemptId);
    if (result.error) {
      finished.current = false;
      toast.error(errorMessage(result.error));
      return;
    }
    router.replace(`/dashboard/results/${attemptId}`);
  }, [attemptId, router, submit]);

  // the server's expiry time is the only clock that counts
  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, Math.round((new Date(expiresAt).getTime() - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) void finish();
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [expiresAt, finish]);

  useEffect(() => {
    const onHidden = () => {
      if (document.visibilityState === "hidden" && !finished.current) void logTabSwitch(attemptId);
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => document.removeEventListener("visibilitychange", onHidden);
  }, [attemptId, logTabSwitch]);

  const answered = Object.values(answers).filter((a) => a.value !== null && a.value !== undefined).length;

  const trySubmit = async () => {
    // give failed saves one more chance before grading
    await Promise.all(questions.filter((q) => unsaved.has(q.mappingId)).map(save));
    await finish();
  };

  return (
    <div className="space-y-4">
      <div className="sticky top-16 z-30 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3">
        <p className="text-sm">উত্তর দেওয়া: {bnNumber(answered)} / {bnNumber(questions.length)}</p>
        <p role="timer" className={secondsLeft !== null && secondsLeft < 60 ? "text-xl font-bold text-destructive" : "text-xl font-bold"}>
          {secondsLeft === null ? "…" : bnDuration(secondsLeft)}
        </p>
        <Button disabled={submitting} onClick={() => setConfirming(true)}>
          {submitting && <Spinner />} জমা দিন
        </Button>
      </div>

      {questions.map((question, i) => (
        <QuestionCard key={question.mappingId} number={i + 1} stem={question.details?.stem ?? ""} passage={question.passage}>
          <AnswerInput question={question} value={answers[question.mappingId]!.value} onChange={(value) => update(question, { value })} />
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              className="accent-primary"
              checked={answers[question.mappingId]!.marked}
              onChange={(e) => update(question, { marked: e.target.checked })}
            />
            পরে আবার দেখব
          </label>
          {unsaved.has(question.mappingId) && (
            <Button variant="destructive" size="sm" onClick={() => save(question)}>সেভ হয়নি — আবার চেষ্টা করুন</Button>
          )}
        </QuestionCard>
      ))}

      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>পরীক্ষা জমা দেবেন?</AlertDialogTitle>
            <AlertDialogDescription>
              {bnNumber(questions.length - answered)}টি প্রশ্নের উত্তর দেওয়া হয়নি। জমা দেওয়ার পর আর বদলানো যাবে না।
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>ফিরে যান</AlertDialogCancel>
            <AlertDialogAction onClick={() => { setConfirming(false); void trySubmit(); }}>জমা দিন</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
