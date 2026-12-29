import type { PastExam } from "@/lib/api/types";
import { Badge } from "@/components/ui/badge";
import { bnDigits, bnNumber } from "@/lib/format";
import { LinkCard } from "./link-card";

export function PastExamGrid({ exams }: { exams: PastExam[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {exams.map((e) => (
        <LinkCard key={e.pastExamId} href={`/question-bank/${e.slug}`} title={e.nameBn}>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{bnDigits(e.year)}</Badge>
            {e.categoryNameBn && <Badge variant="outline">{e.categoryNameBn}</Badge>}
          </div>
          <p className="text-sm text-muted-foreground">{bnNumber(e.totalQuestions)}টি প্রশ্ন</p>
        </LinkCard>
      ))}
    </div>
  );
}
