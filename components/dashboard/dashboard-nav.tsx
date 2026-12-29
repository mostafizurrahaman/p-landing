"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bookmark, ClipboardList, LayoutDashboard, LineChart, LogOut, Pencil, Trophy, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useLogoutMutation } from "@/lib/api/auth.api";
import { errorMessage } from "@/lib/errors";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/dashboard", label: "সারসংক্ষেপ", icon: LayoutDashboard },
  { href: "/dashboard/exams", label: "পরীক্ষা", icon: ClipboardList },
  { href: "/dashboard/practice", label: "নিজে অনুশীলন", icon: Pencil },
  { href: "/dashboard/results", label: "ফলাফল", icon: BarChart3 },
  { href: "/dashboard/topics", label: "টপিক বিশ্লেষণ", icon: LineChart },
  { href: "/dashboard/leaderboard", label: "মেধাতালিকা", icon: Trophy },
  { href: "/dashboard/bookmarks", label: "বুকমার্ক", icon: Bookmark },
  { href: "/dashboard/profile", label: "প্রোফাইল", icon: User },
];

export function DashboardNav() {
  const pathname = usePathname();
  const [logout, { isLoading }] = useLogoutMutation();

  return (
    <aside className={cn("md:w-56 md:shrink-0", pathname.startsWith("/dashboard/exam/") && "hidden md:block")}>
      <nav aria-label="ড্যাশবোর্ড মেনু" className="grid grid-cols-3 gap-1 rounded-xl border border-sidebar-border bg-sidebar p-2 md:sticky md:top-20 md:flex md:flex-col">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center text-xs md:min-h-0 md:flex-row md:justify-start md:gap-2 md:px-3 md:text-left md:text-base",
                active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </Link>
          );
        })}
        <Button
          variant="ghost"
          className="h-auto min-h-14 flex-col gap-1 px-1 text-xs md:min-h-9 md:flex-row md:justify-start md:gap-2 md:px-3 md:text-base"
          disabled={isLoading}
          onClick={async () => {
            const result = await logout();
            if (result.error) return toast.error(errorMessage(result.error));
            // a full load also drops the cached API data
            window.location.assign("/");
          }}
        >
          <LogOut aria-hidden="true" /> লগআউট
        </Button>
      </nav>
    </aside>
  );
}
