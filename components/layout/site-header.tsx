"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const subscribe = () => () => {};
const isSignedIn = () => document.cookie.includes("ph_signed_in=1");

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // read on the client so public pages stay cacheable
  const signedIn = useSyncExternalStore(subscribe, isSignedIn, () => false);
  const close = () => setOpen(false);

  const links = NAV_LINKS.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={close}
      aria-current={pathname.startsWith(link.href) ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 hover:bg-accent hover:text-accent-foreground",
        pathname.startsWith(link.href) ? "bg-accent text-accent-foreground" : "text-muted-foreground",
      )}
    >
      {link.label}
    </Link>
  ));

  const account = (
    <Link
      href={signedIn ? "/dashboard" : "/login"}
      onClick={close}
      className={buttonVariants()}
    >
      {signedIn ? "ড্যাশবোর্ড" : "লগইন"}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-2xl font-bold">{SITE.name}</Link>
        <nav aria-label="প্রধান মেনু" className="hidden items-center gap-1 md:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {account}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="মেনু"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav aria-label="মোবাইল মেনু" className="flex flex-col gap-1 border-t border-border p-4 md:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
