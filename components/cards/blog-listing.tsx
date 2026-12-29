import { PageHeader } from "@/components/common/page-header";
import { LinkPager } from "@/components/common/pager";
import { EmptyState, ErrorState } from "@/components/common/states";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { content } from "@/lib/api/server";
import { BlogGrid } from "./blog-grid";

/** Shared by the blog and the job circular listings. */
export async function BlogListing({
  title,
  description,
  path,
  page,
  type,
}: {
  title: string;
  description: string;
  path: string;
  page: number;
  type?: string;
}) {
  const res = await content.blogs({ page, limit: 12, type });
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ name: title, path }]} />
      <PageHeader title={title} description={description} />
      {!res ? (
        <ErrorState />
      ) : res.data.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <BlogGrid posts={res.data} />
          <LinkPager
            page={page}
            totalPages={res.meta?.totalPages ?? 1}
            hrefFor={(p) => (p === 1 ? path : `${path}?page=${p}`)}
          />
        </>
      )}
    </div>
  );
}
