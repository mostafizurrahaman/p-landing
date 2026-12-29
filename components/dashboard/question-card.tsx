import type { ReactNode } from "react";
import { RichText } from "@/components/common/rich-text";
import { Card, CardContent } from "@/components/ui/card";
import type { Passage } from "@/lib/api/types";
import { bnNumber } from "@/lib/format";

/** Question frame shared by the live exam and the solution review. */
export function QuestionCard({
  number,
  stem,
  passage,
  badge,
  children,
}: {
  number: number;
  stem: string;
  passage: Passage | null;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardContent className="space-y-4">
        {passage && (
          <div className="rounded-lg bg-muted p-3">
            <p className="font-semibold">{passage.titleBn ?? passage.titleEn}</p>
            <RichText html={passage.bodyBn ?? passage.bodyEn ?? ""} />
          </div>
        )}
        <div className="flex items-start gap-2">
          <span className="font-semibold leading-8">{bnNumber(number)}.</span>
          <RichText html={stem} className="min-w-0 flex-1" />
          {badge}
        </div>
        {children}
      </CardContent>
    </Card>
  );
}
