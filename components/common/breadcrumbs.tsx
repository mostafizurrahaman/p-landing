import Link from "next/link";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "হোম", path: "/" }, ...items];
  return (
    <nav aria-label="ব্রেডক্রাম্ব" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((item, i) => (
          <li key={item.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-foreground">{item.name}</span>
            ) : (
              <Link href={item.path} className="hover:text-foreground">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbLd(all)} />
    </nav>
  );
}
