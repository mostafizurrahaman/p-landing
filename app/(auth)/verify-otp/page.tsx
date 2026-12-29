import { AuthCard } from "@/components/auth/auth-card";
import { VerifySignup } from "@/components/auth/verify-signup";

export const metadata = { title: "অ্যাকাউন্ট যাচাই" };

export default function Page() {
  return (
    <AuthCard title="অ্যাকাউন্ট যাচাই" description="ইমেইলে পাঠানো কোডটি দিন">
      <VerifySignup />
    </AuthCard>
  );
}
