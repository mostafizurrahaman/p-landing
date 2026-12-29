import Link from "next/link";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/states";
import { buttonVariants } from "@/components/ui/button";
import type { LeaderboardRow } from "@/lib/api/types";
import { userFetch } from "@/lib/api/user-server";
import { bnNumber } from "@/lib/format";
import { Avatar } from "./avatar";
import { QuerySelect } from "./controls";
import { LoadError } from "./load-error";

export async function Leaderboard({ period, examId }: { period: string; examId: string }) {
  // this endpoint nests its page inside `data`
  const { data, error } = await userFetch<{
    leaderboard: LeaderboardRow[];
    myGlobalPosition?: { rank: number } | null;
    myPosition?: { rank: number } | null;
    exam?: { title: string };
  }>(examId ? `/exam-results/leaderboard/${examId}` : `/exam-results/leaderboard/global?period=${period}`);
  const mine = data?.myGlobalPosition ?? data?.myPosition;
  return (
    <>
      <PageHeader
        title="মেধাতালিকা"
        description={data?.exam?.title}
        action={
          examId ? (
            <Link href="/dashboard/leaderboard" className={buttonVariants({ variant: "outline" })}>সামগ্রিক তালিকা</Link>
          ) : (
          <QuerySelect
            name="period"
            label="সময়কাল"
            value={period}
            options={[["all_time", "সর্বকালের"], ["monthly", "এই মাস"], ["weekly", "এই সপ্তাহ"]]}
          />
          )
        }
      />
      {!data ? (
        <LoadError message={error!} />
      ) : data.leaderboard.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {mine && <p className="font-semibold">আপনার অবস্থান: {bnNumber(mine.rank)}</p>}
          <ol className="divide-y divide-border rounded-xl border border-border bg-card">
            {data.leaderboard.map((row) => (
              <li key={row.rank} className="flex items-center gap-3 p-3">
                <span className="w-10 font-bold">{bnNumber(row.rank)}</span>
                <Avatar name={row.user?.name} />
                <span className="min-w-0 flex-1 truncate">{row.user?.name ?? "পরীক্ষার্থী"}</span>
                {typeof row.finalScore === "number" && <span className="font-semibold">{bnNumber(row.finalScore)}</span>}
              </li>
            ))}
          </ol>
        </>
      )}
    </>
  );
}
