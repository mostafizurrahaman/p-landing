import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { userFetch } from "@/lib/api/user-server";
import { bnDateTime } from "@/lib/format";

interface Attempt {
  _id: string;
  isSelfPractice: boolean;
  expiresAt: string;
  examId?: { title?: string } | null;
}

/** Exams still running, so a closed tab does not lose them. */
export async function OngoingAttempts() {
  const { data } = await userFetch<Attempt[]>("/exam-attempts/my-attempts?status=in_progress&limit=10");
  // eslint-disable-next-line react-hooks/purity -- a server render, once per request
  const now = Date.now();
  const running = data?.filter((a) => Date.parse(a.expiresAt) > now) ?? [];
  if (!running.length) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">চলমান পরীক্ষা</h2>
      <ul className="space-y-3">
        {running.map((a) => (
          <li key={a._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary bg-card p-3">
            <div>
              <p className="font-semibold">{a.isSelfPractice ? "নিজে অনুশীলন" : a.examId?.title ?? "পরীক্ষা"}</p>
              <p className="text-sm text-muted-foreground">শেষ হবে: {bnDateTime(a.expiresAt)}</p>
            </div>
            <Link href={`/dashboard/exam/${a._id}`} prefetch={false} className={buttonVariants({ size: "sm" })}>চালিয়ে যান</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
