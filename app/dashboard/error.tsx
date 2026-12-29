"use client";

import { ErrorState } from "@/components/common/states";

export default function Error({ unstable_retry }: { unstable_retry: () => void }) {
  return <ErrorState title="পৃষ্ঠাটি দেখাতে সমস্যা হয়েছে" onRetry={unstable_retry} />;
}
