"use client";

import { PageHeader } from "@/components/common/page-header";
import { LinkPager } from "@/components/common/pager";
import { QueryState } from "@/components/common/query-state";
import { RichText } from "@/components/common/rich-text";
import { EmptyState } from "@/components/common/states";
import { Card, CardContent } from "@/components/ui/card";
import { useBookmarksQuery } from "@/lib/api/learning.api";
import { RemoveBookmarkButton } from "./bookmark-buttons";

export function Bookmarks({ page }: { page: number }) {
  const query = useBookmarksQuery({ page });
  return (
    <>
      <PageHeader title="বুকমার্ক করা প্রশ্ন" />
      <QueryState query={query}>
        {({ data, meta }) =>
          data.length === 0 ? (
            <EmptyState title="কোনো বুকমার্ক নেই" />
          ) : (
            <>
              {data.map((b) => (
                <Card key={b._id}>
                  <CardContent className="flex items-start justify-between gap-3">
                    <RichText html={b.stem ?? "প্রশ্নটি আর পাওয়া যাচ্ছে না"} className="min-w-0" />
                    <RemoveBookmarkButton questionId={b.questionId} />
                  </CardContent>
                </Card>
              ))}
              <LinkPager page={page} totalPages={meta.totalPages} hrefFor={(p) => `?page=${p}`} />
            </>
          )
        }
      </QueryState>
    </>
  );
}
