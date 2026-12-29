"use client";

import { useEffect } from "react";

/** Counts a read once the page is really open in a browser. The backend drops repeats. */
export function ViewCounter({ slug }: { slug: string }) {
  useEffect(() => {
    void fetch(`/api/proxy/blogs/${encodeURIComponent(slug)}/view`, { method: "POST" }).catch(() => {});
  }, [slug]);
  return null;
}
