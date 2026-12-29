import { notFound } from "next/navigation";
import { ReviewView } from "@/components/dashboard/review";

export const metadata = { title: "সমাধান" };

export default async function Page({ params }: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = await params;
  if (!/^[a-f\d]{24}$/i.test(attemptId)) notFound();
  return <ReviewView attemptId={attemptId} />;
}
