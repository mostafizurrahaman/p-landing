import { Alert, AlertDescription } from "@/components/ui/alert";
import { errorMessage } from "@/lib/errors";

export function FormError({ error }: { error: unknown }) {
  if (!error) return null;
  return (
    <Alert variant="destructive">
      <AlertDescription>{errorMessage(error)}</AlertDescription>
    </Alert>
  );
}
