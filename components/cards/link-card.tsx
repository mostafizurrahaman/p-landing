import type { ReactNode } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

/** A card whose whole surface is one link, named by its heading. */
export function LinkCard({ href, title, children }: { href: string; title: string; children?: ReactNode }) {
  return (
    <Card className="reveal relative h-full transition hover:bg-accent motion-safe:hover:-translate-y-1 hover:shadow-md">
      <CardContent className="space-y-2">
        <h3 className="text-lg font-semibold">
          <Link href={href} className="after:absolute after:inset-0">{title}</Link>
        </h3>
        {children}
      </CardContent>
    </Card>
  );
}
