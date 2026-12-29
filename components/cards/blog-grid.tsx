import Image from "next/image";
import type { BlogCard } from "@/lib/api/types";
import { bnDate, bnNumber } from "@/lib/format";
import { LinkCard } from "./link-card";

const optimisable = (src: string) => /^https:\/\/(res\.cloudinary\.com|[^/]+\.amazonaws\.com)\//.test(src);

export function BlogGrid({ posts }: { posts: BlogCard[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <LinkCard key={post._id} href={`/blog/${post.slug}`} title={post.title}>
          {post.coverImage && optimisable(post.coverImage) && (
            <Image
              src={post.coverImage}
              alt={post.coverAlt || post.title}
              width={600}
              height={340}
              sizes="(max-width: 640px) 100vw, 33vw"
              className="aspect-video w-full rounded-lg object-cover"
            />
          )}
          {post.excerpt && <p className="line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>}
          <p className="text-xs text-muted-foreground">
            {post.jobInfo?.applicationDeadline
              ? `আবেদনের শেষ তারিখ: ${bnDate(post.jobInfo.applicationDeadline)}`
              : `${bnDate(post.publishedAt)}${post.readingTime ? ` · ${bnNumber(post.readingTime)} মিনিট` : ""}`}
          </p>
        </LinkCard>
      ))}
    </div>
  );
}
