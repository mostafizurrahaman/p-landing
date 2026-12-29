"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { toast } from "sonner";
import { FormError } from "@/components/auth/form-error";
import { FormField } from "@/components/common/form-field";
import { PasswordInput } from "@/components/common/password-input";
import { SubmitButton } from "@/components/common/submit-button";
import { Card, CardContent } from "@/components/ui/card";
import { useChangePasswordMutation } from "@/lib/api/auth.api";
import { changePasswordSchema } from "@/lib/schemas";

export function PasswordForm() {
  const [change, { error, isLoading }] = useChangePasswordMutation();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof changePasswordSchema>>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { oldPassword: "", newPassword: "" },
  });

  return (
    <Card className="max-w-lg">
      <CardContent>
        <form method="post"
          noValidate
          className="space-y-4"
          onSubmit={handleSubmit(async (values) => {
            const result = await change(values);
            if (result.error) return;
            reset();
            toast.success("পাসওয়ার্ড বদলানো হয়েছে");
          })}
        >
          <h2 className="text-lg font-semibold">পাসওয়ার্ড পরিবর্তন</h2>
          <FormError error={error} />
          <FormField label="বর্তমান পাসওয়ার্ড" error={errors.oldPassword?.message}>
            <PasswordInput autoComplete="current-password" {...register("oldPassword")} />
          </FormField>
          <FormField label="নতুন পাসওয়ার্ড" error={errors.newPassword?.message}>
            <PasswordInput autoComplete="new-password" {...register("newPassword")} />
          </FormField>
          <SubmitButton loading={isLoading}>সেভ করুন</SubmitButton>
        </form>
      </CardContent>
    </Card>
  );
}
