"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Spinner } from "@/components/common/loader";
import { Button } from "@/components/ui/button";
import { useStartExamMutation } from "@/lib/api/learning.api";
import { errorMessage } from "@/lib/errors";

export function StartExamButton({ examId, blocked }: { examId: string; blocked: string | null }) {
  const router = useRouter();
  const [start, { isLoading }] = useStartExamMutation();

  return (
    <Button
      disabled={isLoading || !!blocked}
      onClick={async () => {
        const result = await start(examId);
        if (result.error) return toast.error(errorMessage(result.error));
        router.push(`/dashboard/exam/${result.data.attemptId}`);
      }}
    >
      {isLoading && <Spinner />}
      {blocked ?? "পরীক্ষা শুরু করুন"}
    </Button>
  );
}
