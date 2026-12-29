import { ExamList } from "@/components/dashboard/exam-list";
import { examFilters } from "@/lib/exam-filters";

export const metadata = { title: "পরীক্ষা" };

export default async function Page({ searchParams }: PageProps<"/dashboard/exams">) {
  const params = await searchParams;
  return <ExamList page={Math.max(1, Number(params.page) || 1)} filters={examFilters(params)} />;
}
