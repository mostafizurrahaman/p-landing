import { SubjectGrid } from "@/components/cards/subject-grid";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState, ErrorState } from "@/components/common/states";
import { content } from "@/lib/api/server";
import { pageMetadata } from "@/lib/seo";

const description = "বাংলা, ইংরেজি, গণিত, সাধারণ জ্ঞানসহ সরকারি চাকরি পরীক্ষার সব বিষয়ের প্রস্তুতি।";

export const metadata = pageMetadata({ title: "বিষয়ভিত্তিক প্রস্তুতি", description, path: "/subjects" });
export const revalidate = 300;

export default async function SubjectsPage() {
  const res = await content.subjects();
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ name: "বিষয়সমূহ", path: "/subjects" }]} />
      <PageHeader title="বিষয়ভিত্তিক প্রস্তুতি" description={description} />
      {!res ? <ErrorState /> : res.data.length ? <SubjectGrid subjects={res.data} /> : <EmptyState />}
    </div>
  );
}
