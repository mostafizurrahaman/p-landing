import Link from "next/link";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/states";
import { buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { MasteryOverview, TopicMastery } from "@/lib/api/types";
import { userFetch } from "@/lib/api/user-server";
import { bnNumber } from "@/lib/format";
import { LoadError } from "./load-error";

function TopicList({ topics }: { topics: TopicMastery[] }) {
  return (
    <ul className="space-y-3">
      {topics.map((t) => (
        <li key={t._id} className="space-y-2 rounded-xl border border-border bg-card p-3">
          <div className="flex flex-wrap justify-between gap-2">
            <p className="font-medium">
              {t.topic.name}
              {t.subject && <span className="text-muted-foreground"> · {t.subject.name}</span>}
            </p>
            <p className="text-sm text-muted-foreground">
              {bnNumber(t.totalCorrect)}/{bnNumber(t.totalQuestionsAttempted)} সঠিক · {bnNumber(t.accuracyPercentage)}%
            </p>
          </div>
          <Progress value={t.accuracyPercentage} aria-label={t.topic.name} />
        </li>
      ))}
    </ul>
  );
}

function Section({ title, empty, topics, error }: { title: string; empty: string; topics?: TopicMastery[]; error?: string }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      {!topics ? <LoadError message={error!} /> : topics.length ? <TopicList topics={topics} /> : <EmptyState title={empty} />}
    </section>
  );
}

async function SubjectTopics({ subjectId }: { subjectId: string }) {
  const { data, error } = await userFetch<{ topics: TopicMastery[] }>(`/user-mastery/subject/${subjectId}`);
  return (
    <Section title="এই বিষয়ের টপিক" empty="এই বিষয়ে এখনো অনুশীলন করেননি" topics={data?.topics} error={error} />
  );
}

async function Summary() {
  const [weak, strong, overview] = await Promise.all([
    userFetch<TopicMastery[]>("/user-mastery/weak-topics"),
    userFetch<TopicMastery[]>("/user-mastery/strong-topics"),
    userFetch<MasteryOverview>("/user-mastery/overview"),
  ]);
  const subjects = overview.data?.subjectBreakdown ?? [];
  return (
    <>
      {!!subjects.length && (
        <nav aria-label="বিষয়" className="flex flex-wrap gap-2">
          {subjects.map((s) => (
            <Link key={s._id} href={`/dashboard/topics?subject=${s._id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
              {s.name ?? "বিষয়"}
            </Link>
          ))}
        </nav>
      )}
      <Section title="যেগুলোতে আরও অনুশীলন দরকার" empty="দুর্বল কোনো টপিক পাওয়া যায়নি" topics={weak.data} error={weak.error} />
      <Section title="যেগুলোতে আপনি ভালো" empty="আরও অনুশীলন করলে এখানে দেখা যাবে" topics={strong.data} error={strong.error} />
    </>
  );
}

export function Topics({ subjectId }: { subjectId: string }) {
  return (
    <>
      <PageHeader
        title="টপিক বিশ্লেষণ"
        action={subjectId ? <Link href="/dashboard/topics" className={buttonVariants({ variant: "outline" })}>সব বিষয়</Link> : undefined}
      />
      {subjectId ? <SubjectTopics subjectId={subjectId} /> : <Summary />}
    </>
  );
}
