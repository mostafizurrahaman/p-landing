import { PageHeader } from "@/components/common/page-header";
import { LinkPager } from "@/components/common/pager";
import { EmptyState } from "@/components/common/states";
import type { MyResult } from "@/lib/api/types";
import { userFetch } from "@/lib/api/user-server";
import { LoadError } from "./load-error";
import { ResultList } from "./result-list";

export async function Results({ page }: { page: number }) {
  const { data, meta, error } = await userFetch<MyResult[]>(`/exam-results/my-results?page=${page}&limit=10`);
  return (
    <>
      <PageHeader title="আমার ফলাফল" />
      {!data ? (
        <LoadError message={error!} />
      ) : data.length ? (
        <>
          <ResultList results={data} />
          <LinkPager page={page} totalPages={meta.totalPages} hrefFor={(p) => `?page=${p}`} />
        </>
      ) : (
        <EmptyState title="এখনো কোনো ফলাফল নেই" />
      )}
    </>
  );
}
