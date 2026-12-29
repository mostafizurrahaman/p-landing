import { Topics } from "@/components/dashboard/topics";

export const metadata = { title: "টপিক বিশ্লেষণ" };

export default async function Page({ searchParams }: PageProps<"/dashboard/topics">) {
  const { subject } = await searchParams;
  return <Topics subjectId={typeof subject === "string" && /^[a-f\d]{24}$/i.test(subject) ? subject : ""} />;
}
