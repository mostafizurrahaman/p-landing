"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormField } from "@/components/common/form-field";
import { PasswordInput } from "@/components/common/password-input";
import { SubmitButton } from "@/components/common/submit-button";
import { Input } from "@/components/ui/input";
import { useLoginMutation } from "@/lib/api/auth.api";
import { rememberEmail, safeNext } from "@/lib/auth-flow";
import { loginSchema, type LoginValues } from "@/lib/schemas";
import { FormError } from "./form-error";

export function LoginForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [login, { error, isLoading }] = useLoginMutation();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await login(values);
    if (!result.error) return router.replace(next);
    const message = (result.error as { data?: { message?: string } }).data?.message ?? "";
    if (/not verified/i.test(message)) {
      rememberEmail(values.email);
      router.push("/verify-otp");
    }
  });

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      <FormError error={error} />
      <FormField label="ইমেইল" error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...register("email")} />
      </FormField>
      <FormField label="পাসওয়ার্ড" error={errors.password?.message}>
        <PasswordInput autoComplete="current-password" {...register("password")} />
      </FormField>
      <SubmitButton loading={isLoading} className="w-full">লগইন করুন</SubmitButton>
      <p className="flex justify-between text-sm">
        <Link href="/forgot-password" className="underline underline-offset-4">পাসওয়ার্ড ভুলে গেছেন?</Link>
        <Link href="/register" className="underline underline-offset-4">নতুন অ্যাকাউন্ট</Link>
      </p>
    </form>
  );
}
