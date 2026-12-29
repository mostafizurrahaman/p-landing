"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export function RetryButton() {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <Button variant="outline" disabled={pending} onClick={() => start(() => router.refresh())}>
      আবার চেষ্টা করুন
    </Button>
  );
}

/** A filter kept in the URL, so the server renders the filtered page. */
export function QuerySelect({
  name,
  label,
  value,
  options,
}: {
  name: string;
  label: string;
  value: string;
  options: [value: string, label: string][];
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <NativeSelect
      aria-label={label}
      aria-busy={pending}
      value={value}
      onChange={(e) => {
        const next = e.target.value ? `?${name}=${e.target.value}` : "?";
        start(() => router.push(next, { scroll: false }));
      }}
    >
      {options.map(([v, text]) => (
        <NativeSelectOption key={v} value={v}>{text}</NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
