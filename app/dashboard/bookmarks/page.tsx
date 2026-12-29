import { Bookmarks } from "@/components/dashboard/bookmarks";

export const metadata = { title: "বুকমার্ক" };

export default async function Page({ searchParams }: PageProps<"/dashboard/bookmarks">) {
  const { page } = await searchParams;
  return <Bookmarks page={Math.max(1, Number(page) || 1)} />;
}
