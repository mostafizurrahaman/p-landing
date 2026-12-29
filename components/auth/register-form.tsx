"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/common/form-field";
import { PasswordInput } from "@/components/common/password-input";
import { SubmitButton } from "@/components/common/submit-button";
import { Input } from "@/components/ui/input";
import { useSignupMutation } from "@/lib/api/auth.api";
import { rememberEmail } from "@/lib/auth-flow";
import { registerSchema, type RegisterValues } from "@/lib/schemas";
import { FormError } from "./form-error";

export function RegisterForm() {
  const router = useRouter();
  const [signup, { error, isLoading }] = useSignupMutation();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", phone: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    // the backend stores numbers with the country code
    const result = await signup({ ...values, phone: `88${values.phone}` });
    if (result.error) return;
    rememberEmail(values.email);
    router.push("/verify-otp");
  });

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      <FormError error={error} />
      <FormField label="আপনার নাম" error={errors.name?.message}>
        <Input autoComplete="name" {...register("name")} />
      </FormField>
      <FormField label="ইমেইল" error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...register("email")} />
      </FormField>
      <FormField label="মোবাইল নম্বর" hint="যেমন: 01712345678" error={errors.phone?.message}>
        <Input type="tel" inputMode="numeric" autoComplete="tel-national" {...register("phone")} />
      </FormField>
      <FormField label="পাসওয়ার্ড" hint="৮+ অক্ষর, বড় ও ছোট হাতের অক্ষর, সংখ্যা ও চিহ্ন" error={errors.password?.message}>
        <PasswordInput autoComplete="new-password" {...register("password")} />
      </FormField>
      <p className="text-center text-sm text-muted-foreground">
        অ্যাকাউন্ট খুললে আপনি <Link href="/terms" className="underline underline-offset-4">শর্তাবলি</Link> ও{" "}
        <Link href="/privacy" className="underline underline-offset-4">গোপনীয়তা নীতি</Link> মেনে নিচ্ছেন।
      </p>
      <SubmitButton loading={isLoading} className="w-full">অ্যাকাউন্ট খুলুন</SubmitButton>
      <p className="text-center text-sm">
        অ্যাকাউন্ট আছে? <Link href="/login" className="underline underline-offset-4">লগইন করুন</Link>
      </p>
    </form>
  );
}
