import type { ReactNode } from "react";
import { AlertCircle, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

function State({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
      {icon}
      <p className="font-medium text-card-foreground">{title}</p>
      {children}
    </div>
  );
}

export function EmptyState({ title = "এখনো কিছু নেই", children }: { title?: string; children?: ReactNode }) {
  return (
    <State icon={<Inbox aria-hidden="true" className="size-8 text-muted-foreground" />} title={title}>
      {children}
    </State>
  );
}

export function ErrorState({
  title = "তথ্য লোড করা যায়নি",
  onRetry,
  children,
}: {
  title?: string;
  onRetry?: () => void;
  children?: ReactNode;
}) {
  return (
    <div role="alert">
      <State icon={<AlertCircle aria-hidden="true" className="size-8 text-destructive" />} title={title}>
        {children}
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            আবার চেষ্টা করুন
          </Button>
        )}
      </State>
    </div>
  );
}
