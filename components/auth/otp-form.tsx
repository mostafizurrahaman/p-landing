"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { FormField } from "@/components/common/form-field";
import { SubmitButton } from "@/components/common/submit-button";
import { Input } from "@/components/ui/input";
import { otpSchema } from "@/lib/schemas";

export function OtpForm({ loading, onSubmit }: { loading: boolean; onSubmit: (otp: string) => unknown }) {
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });
  return (
    <form method="post" onSubmit={handleSubmit(({ otp }) => onSubmit(otp))} noValidate className="space-y-4">
      <FormField label="যাচাইকরণ কোড" hint="আপনার ইমেইলে পাঠানো ৬ সংখ্যার কোড" error={errors.otp?.message}>
        <Input inputMode="numeric" autoComplete="one-time-code" maxLength={6} {...register("otp")} />
      </FormField>
      <SubmitButton loading={loading} className="w-full">যাচাই করুন</SubmitButton>
    </form>
  );
}
