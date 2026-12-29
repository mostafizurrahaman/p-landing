import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return <Loader2 aria-hidden="true" className={cn("size-4 animate-spin", className)} />;
}

export function PageLoader({ label = "লোড হচ্ছে..." }: { label?: string }) {
  return (
    <div role="status" className="flex min-h-48 flex-col items-center justify-center gap-3 text-muted-foreground">
      <Spinner className="size-8" />
      <p>{label}</p>
    </div>
  );
}
