import { PageHeader } from "@/components/common/page-header";
import { LoadError } from "@/components/dashboard/load-error";
import { PracticeForm } from "@/components/dashboard/practice-form";
import type { Category, Subject } from "@/lib/api/types";
import { userFetch } from "@/lib/api/user-server";

export const metadata = { title: "নিজে অনুশীলন" };

export default async function Page({ searchParams }: PageProps<"/dashboard/practice">) {
  const { subject } = await searchParams;
  const [subjects, categories] = await Promise.all([
    userFetch<Subject[]>("/subject/published?limit=100&sortBy=sortOrder&sortOrder=asc"),
    userFetch<Category[]>("/category/published?limit=100"),
  ]);
  return (
    <>
      <PageHeader title="নিজে অনুশীলন" description="বিষয়, প্রশ্ন সংখ্যা ও সময় বেছে পরীক্ষা দিন।" />
      {!subjects.data ? (
        <LoadError message={subjects.error!} />
      ) : (
        <PracticeForm
          preset={typeof subject === "string" ? subject : ""}
          subjects={subjects.data}
          categories={categories.data ?? []}
        />
      )}
    </>
  );
}
