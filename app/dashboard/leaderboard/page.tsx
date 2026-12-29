import { Leaderboard } from "@/components/dashboard/leaderboard";

export const metadata = { title: "মেধাতালিকা" };

export default async function Page({ searchParams }: PageProps<"/dashboard/leaderboard">) {
  const { period, exam } = await searchParams;
  return (
    <Leaderboard
      period={period === "monthly" || period === "weekly" ? period : "all_time"}
      examId={typeof exam === "string" && /^[a-f\d]{24}$/i.test(exam) ? exam : ""}
    />
  );
}
