import { notFound } from "next/navigation";
import { ExamPlayer } from "@/components/dashboard/exam-player";

export const metadata = { title: "পরীক্ষা চলছে" };

export default async function Page({ params }: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = await params;
  if (!/^[a-f\d]{24}$/i.test(attemptId)) notFound();
  return <ExamPlayer attemptId={attemptId} />;
}
