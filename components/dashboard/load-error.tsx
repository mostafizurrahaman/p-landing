import { ErrorState } from "@/components/common/states";
import { RetryButton } from "./controls";

export function LoadError({ message }: { message: string }) {
  return (
    <ErrorState title={message}>
      <RetryButton />
    </ErrorState>
  );
}
