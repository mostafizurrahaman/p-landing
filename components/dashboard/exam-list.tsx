import Form from "next/form";
import Link from "next/link";
import { PageHeader } from "@/components/common/page-header";
import { LinkPager } from "@/components/common/pager";
import { EmptyState } from "@/components/common/states";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Card, CardContent } from "@/components/ui/card";
import type { Category, Exam, Subject, Track } from "@/lib/api/types";
import { userFetch } from "@/lib/api/user-server";
import { EXAM_LEVELS, EXAM_TYPES as TYPES } from "@/lib/exam-filters";
import { bnDateTime, bnNumber } from "@/lib/format";
import { LoadError } from "./load-error";
import { StartExamButton } from "./start-exam-button";

/** A live exam can only be started inside its window; the backend enforces it. */
function blockedLabel(exam: Exam, now: number) {
  if (exam.examType === "live") {
    if (exam.startTime && now < Date.parse(exam.startTime)) return "এখনো শুরু হয়নি";
    if (exam.endTime && now >= Date.parse(exam.endTime)) return "সময় শেষ";
  }
  return null;
}

function Filter({ name, label, all, value, options }: { name: string; label: string; all: string; value?: string; options: [string, string][] }) {
  return (
    <NativeSelect name={name} aria-label={label} defaultValue={value ?? ""} className="w-full">
      <NativeSelectOption value="">{all}</NativeSelectOption>
      {options.map(([v, text]) => (
        <NativeSelectOption key={v} value={v}>{text}</NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

export async function ExamList({ page, filters }: { page: number; filters: Record<string, string> }) {
  const query = new URLSearchParams({ ...filters, status: "published", limit: "12", page: String(page) });
  const [{ data, meta, error }, categories, tracks, subjects] = await Promise.all([
    userFetch<Exam[]>(`/exams/all?${query}`),
    userFetch<Category[]>("/category/published?limit=100"),
    userFetch<Track[]>("/track/published?limit=100&projection=options"),
    userFetch<Subject[]>("/subject/published?limit=100&sortBy=sortOrder&sortOrder=asc"),
  ]);
  // eslint-disable-next-line react-hooks/purity -- a server render, once per request
  const now = Date.now();
  const filtered = Object.keys(filters).length > 0;

  return (
    <>
      <PageHeader title="পরীক্ষা" />
      {/* the key resets the fields when the URL changes, e.g. after clearing */}
      <Form key={new URLSearchParams(filters).toString()} action="/dashboard/exams" scroll={false} className="grid gap-3 rounded-xl border border-border bg-card p-3 sm:grid-cols-2 lg:grid-cols-3">
        <Input type="search" name="searchTerm" aria-label="পরীক্ষার নাম" placeholder="পরীক্ষার নাম লিখুন" maxLength={100} defaultValue={filters.searchTerm} />
        <Filter name="examType" label="পরীক্ষার ধরন" all="সব ধরন" value={filters.examType} options={Object.entries(TYPES)} />
        <Filter name="examLevel" label="লেভেল" all="সব লেভেল" value={filters.examLevel} options={Object.entries(EXAM_LEVELS)} />
        <Filter name="category" label="ক্যাটাগরি" all="সব ক্যাটাগরি" value={filters.category} options={(categories.data ?? []).map((c) => [c.categoryId, c.nameBn])} />
        <Filter name="track" label="ট্র্যাক" all="সব ট্র্যাক" value={filters.track} options={(tracks.data ?? []).map((t) => [t.trackId, t.nameBn])} />
        <Filter name="subject" label="বিষয়" all="সব বিষয়" value={filters.subject} options={(subjects.data ?? []).map((s) => [s.subjectId, s.nameBn])} />
        <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
          <Button type="submit">খুঁজুন</Button>
          {filtered && <Link href="/dashboard/exams" className={buttonVariants({ variant: "outline" })}>সব মুছুন</Link>}
        </div>
      </Form>
      {!data ? (
        <LoadError message={error!} />
      ) : data.length === 0 ? (
        <EmptyState title={filtered ? "এই filter-এ কোনো পরীক্ষা নেই" : "এখন কোনো পরীক্ষা নেই"} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.map((exam) => (
              <Card key={exam._id}>
                <CardContent className="space-y-3">
                  <Badge variant="secondary">{TYPES[exam.examType]}</Badge>
                  <h2 className="text-lg font-semibold">{exam.title}</h2>
                  <p className="text-sm text-muted-foreground">
                    {bnNumber(exam.totalQuestions)}টি প্রশ্ন · {bnNumber(exam.durationMins)} মিনিট · পূর্ণমান {bnNumber(exam.totalMarks)}
                    {exam.negativeMarks > 0 && ` · প্রতি ভুলে −${bnNumber(exam.negativeMarks)}`}
                  </p>
                  {exam.examType === "live" && exam.startTime && (
                    <p className="text-sm">সময়: {bnDateTime(exam.startTime)} – {bnDateTime(exam.endTime)}</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <StartExamButton examId={exam._id} blocked={blockedLabel(exam, now)} />
                    <Link href={`/dashboard/leaderboard?exam=${exam._id}`} prefetch={false} className={buttonVariants({ variant: "outline" })}>মেধাতালিকা</Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <LinkPager page={page} totalPages={meta.totalPages} hrefFor={(p) => `?${new URLSearchParams({ ...filters, page: String(p) })}`} />
        </>
      )}
    </>
  );
}
