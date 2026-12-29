"use client";

import { ErrorState } from "@/components/common/states";

export default function Error({ unstable_retry }: { unstable_retry: () => void }) {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-16">
      <ErrorState title="কিছু একটা সমস্যা হয়েছে" onRetry={unstable_retry} />
    </main>
  );
}
