"use client";

import { Bookmark, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAddBookmarkMutation, useRemoveBookmarkMutation } from "@/lib/api/learning.api";
import { errorMessage } from "@/lib/errors";

export function AddBookmarkButton({ questionId }: { questionId: string }) {
  const [add, { isLoading }] = useAddBookmarkMutation();
  return (
    <Button
      variant="outline"
      size="sm"
      disabled={isLoading}
      onClick={async () => {
        const result = await add(questionId);
        if (result.error) return toast.error(errorMessage(result.error));
        toast.success("বুকমার্ক করা হয়েছে");
      }}
    >
      <Bookmark /> বুকমার্ক
    </Button>
  );
}

export function RemoveBookmarkButton({ questionId }: { questionId: string }) {
  const [remove, { isLoading }] = useRemoveBookmarkMutation();
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="বুকমার্ক মুছুন"
      disabled={isLoading}
      onClick={async () => {
        const result = await remove(questionId);
        if (result.error) toast.error(errorMessage(result.error));
      }}
    >
      <Trash2 />
    </Button>
  );
}
