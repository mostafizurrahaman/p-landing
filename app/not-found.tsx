import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "পৃষ্ঠাটি পাওয়া যায়নি" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">৪০৪ — পৃষ্ঠাটি পাওয়া যায়নি</h1>
      <p className="text-muted-foreground">আপনি যে পৃষ্ঠা খুঁজছেন তা সরানো হয়েছে অথবা নেই।</p>
      <Link href="/" className={buttonVariants({ size: "lg" })}>হোমে ফিরুন</Link>
    </main>
  );
}
