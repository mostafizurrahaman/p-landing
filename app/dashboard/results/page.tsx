import { Results } from "@/components/dashboard/results";

export const metadata = { title: "ফলাফল" };

export default async function Page({ searchParams }: PageProps<"/dashboard/results">) {
  const { page } = await searchParams;
  return <Results page={Math.max(1, Number(page) || 1)} />;
}
