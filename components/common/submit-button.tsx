import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "./loader";

export function SubmitButton({ loading, children, ...props }: ComponentProps<typeof Button> & { loading: boolean }) {
  return (
    <Button type="submit" size="lg" {...props} disabled={loading || props.disabled}>
      {loading && <Spinner />}
      {children}
    </Button>
  );
}
