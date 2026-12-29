import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { bnNumber } from "@/lib/format";

const Label = ({ page, total }: { page: number; total: number }) => (
  <span className="text-sm text-muted-foreground">
    পৃষ্ঠা {bnNumber(page)} / {bnNumber(total)}
  </span>
);

/** Real links, so search engines can follow every page. */
export function LinkPager({ page, totalPages, hrefFor }: { page: number; totalPages: number; hrefFor: (page: number) => string }) {
  if (totalPages <= 1) return null;
  const link = buttonVariants({ variant: "outline" });
  return (
    <nav aria-label="পৃষ্ঠা" className="flex items-center justify-center gap-4">
      {page > 1 && <Link rel="prev" className={link} href={hrefFor(page - 1)}>আগের</Link>}
      <Label page={page} total={totalPages} />
      {page < totalPages && <Link rel="next" className={link} href={hrefFor(page + 1)}>পরের</Link>}
    </nav>
  );
}
