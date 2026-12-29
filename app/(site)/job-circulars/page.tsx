import type { Metadata } from "next";
import { BlogListing } from "@/components/cards/blog-listing";
import { pageNumber } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";

const description = "সর্বশেষ সরকারি ও ব্যাংক চাকরির নিয়োগ বিজ্ঞপ্তি, আবেদনের শেষ তারিখসহ।";

export async function generateMetadata({ searchParams }: PageProps<"/job-circulars">): Promise<Metadata> {
  const page = pageNumber((await searchParams).page);
  return pageMetadata({
    title: page > 1 ? `চাকরির খবর — পৃষ্ঠা ${page}` : "সরকারি চাকরির নিয়োগ বিজ্ঞপ্তি",
    description,
    path: page > 1 ? `/job-circulars?page=${page}` : "/job-circulars",
  });
}

export default async function JobCircularsPage({ searchParams }: PageProps<"/job-circulars">) {
  const page = pageNumber((await searchParams).page);
  return <BlogListing title="চাকরির খবর" description={description} path="/job-circulars" page={page} type="job_circular" />;
}
