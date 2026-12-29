import type { Subject } from "@/lib/api/types";
import { LinkCard } from "./link-card";

export function SubjectGrid({ subjects }: { subjects: Subject[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {subjects.map((s) => (
        <LinkCard key={s.subjectId} href={`/subjects/${s.slug}`} title={s.nameBn}>
          <p className="text-sm text-muted-foreground">{s.nameEn}</p>
        </LinkCard>
      ))}
    </div>
  );
}
