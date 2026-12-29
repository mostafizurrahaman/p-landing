import { LinkCard } from "@/components/cards/link-card";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState } from "@/components/common/states";
import { content } from "@/lib/api/server";
import { categoryPath, pageMetadata } from "@/lib/seo";

const description = "বিসিএস, ব্যাংক, শিক্ষক নিয়োগসহ চাকরির পরীক্ষার ক্যাটাগরি অনুযায়ী প্রস্তুতি।";

export const metadata = pageMetadata({ title: "পরীক্ষার ক্যাটাগরি", description, path: "/categories" });
export const revalidate = 300;

export default async function CategoriesPage() {
  const res = await content.categories();

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ name: "ক্যাটাগরি", path: "/categories" }]} />
      <PageHeader title="পরীক্ষার ক্যাটাগরি" description={description} />
      {!res ? (
        <ErrorState />
      ) : res.data.length === 0 ? (
        <EmptyState title="কোনো ক্যাটাগরি পাওয়া যায়নি" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {res.data.map((c) => (
            <LinkCard key={c.categoryId} href={categoryPath(c)} title={c.nameBn}>
              {c.collectionName && <p className="text-sm text-muted-foreground">{c.collectionName}</p>}
            </LinkCard>
          ))}
        </div>
      )}
    </div>
  );
}
