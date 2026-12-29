import Link from "next/link";
import { LEGAL_LINKS, NAV_LINKS, SITE } from "@/lib/site";
import { bnDigits } from "@/lib/format";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xl font-bold">{SITE.name}</p>
          <p className="max-w-md text-sm text-muted-foreground">{SITE.description}</p>
        </div>
        <nav aria-label="ফুটার মেনু" className="flex flex-col gap-2 text-sm sm:items-end">
          {[...NAV_LINKS, ...LEGAL_LINKS].map((link) => (
            <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="border-t border-border py-4 text-center text-sm text-muted-foreground">
        © {bnDigits(new Date().getFullYear())} {SITE.name}
      </p>
    </footer>
  );
}
