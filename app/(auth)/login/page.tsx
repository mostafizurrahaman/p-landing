import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { PageLoader } from "@/components/common/loader";

export const metadata = { title: "লগইন" };

export default function Page() {
  return (
    <AuthCard title="লগইন" description="আপনার অ্যাকাউন্টে প্রবেশ করুন">
      <Suspense fallback={<PageLoader />}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
