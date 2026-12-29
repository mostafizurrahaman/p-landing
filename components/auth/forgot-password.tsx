"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FormField } from "@/components/common/form-field";
import { PasswordInput } from "@/components/common/password-input";
import { SubmitButton } from "@/components/common/submit-button";
import { Input } from "@/components/ui/input";
import { useForgotPasswordMutation, useResetPasswordMutation, useVerifyResetOtpMutation } from "@/lib/api/auth.api";
import { emailSchema, resetSchema } from "@/lib/schemas";
import { FormError } from "./form-error";
import { OtpForm } from "./otp-form";

export function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [send, sendState] = useForgotPasswordMutation();
  const [verify, verifyState] = useVerifyResetOtpMutation();
  const [reset, resetState] = useResetPasswordMutation();

  const emailForm = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema), defaultValues: { email: "" } });
  const passwordForm = useForm<z.infer<typeof resetSchema>>({ resolver: zodResolver(resetSchema), defaultValues: { password: "" } });

  if (token) {
    return (
      <form method="post"
        noValidate
        className="space-y-4"
        onSubmit={passwordForm.handleSubmit(async ({ password }) => {
          const result = await reset({ token, password });
          if (result.error) return;
          toast.success("পাসওয়ার্ড বদলানো হয়েছে। লগইন করুন।");
          router.replace("/login");
        })}
      >
        <FormError error={resetState.error} />
        <FormField label="নতুন পাসওয়ার্ড" error={passwordForm.formState.errors.password?.message}>
          <PasswordInput autoComplete="new-password" {...passwordForm.register("password")} />
        </FormField>
        <SubmitButton loading={resetState.isLoading} className="w-full">পাসওয়ার্ড সেভ করুন</SubmitButton>
      </form>
    );
  }

  if (email) {
    return (
      <div className="space-y-4">
        <FormError error={verifyState.error} />
        <OtpForm
          loading={verifyState.isLoading}
          onSubmit={async (otp) => {
            const result = await verify({ email, otp });
            if (result.data) setToken(result.data.data.token);
          }}
        />
      </div>
    );
  }

  return (
    <form method="post"
      noValidate
      className="space-y-4"
      onSubmit={emailForm.handleSubmit(async (values) => {
        const result = await send(values);
        if (!result.error) setEmail(values.email);
      })}
    >
      <FormError error={sendState.error} />
      <FormField label="ইমেইল" error={emailForm.formState.errors.email?.message}>
        <Input type="email" autoComplete="email" {...emailForm.register("email")} />
      </FormField>
      <SubmitButton loading={sendState.isLoading} className="w-full">কোড পাঠান</SubmitButton>
    </form>
  );
}
