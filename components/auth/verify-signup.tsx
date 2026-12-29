"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useResendSignupOtpMutation, useVerifySignupOtpMutation } from "@/lib/api/auth.api";
import { pendingEmail } from "@/lib/auth-flow";
import { errorMessage } from "@/lib/errors";
import { FormError } from "./form-error";
import { OtpForm } from "./otp-form";

const subscribe = () => () => {};

export function VerifySignup() {
  const router = useRouter();
  const email = useSyncExternalStore(subscribe, pendingEmail, () => "");
  const [verify, { error, isLoading }] = useVerifySignupOtpMutation();
  const [resend, resendState] = useResendSignupOtpMutation();
  const [sent, setSent] = useState(false);

  if (!email) {
    return (
      <p className="text-center text-muted-foreground">
        যাচাই করার মতো কোনো ইমেইল নেই। <Link href="/login" className="underline">লগইন করুন</Link>
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-center text-sm break-all">{email}</p>
      <FormError error={error} />
      <OtpForm
        loading={isLoading}
        onSubmit={async (otp) => {
          const result = await verify({ email, otp });
          if (result.error) return;
          toast.success("অ্যাকাউন্ট যাচাই হয়েছে। এবার লগইন করুন।");
          router.replace("/login");
        }}
      />
      <Button
        variant="link"
        className="w-full"
        disabled={resendState.isLoading}
        onClick={async () => {
          const result = await resend({ email });
          if (result.error) return toast.error(errorMessage(result.error));
          setSent(true);
          toast.success("নতুন কোড পাঠানো হয়েছে।");
        }}
      >
        {sent ? "আবার কোড পাঠান" : "কোড পাননি? আবার পাঠান"}
      </Button>
    </div>
  );
}
