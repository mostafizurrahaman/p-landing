import { AuthCard } from "@/components/auth/auth-card";
import { ForgotPassword } from "@/components/auth/forgot-password";

export const metadata = { title: "পাসওয়ার্ড পুনরুদ্ধার" };

export default function Page() {
  return (
    <AuthCard title="পাসওয়ার্ড পুনরুদ্ধার" description="ইমেইলের মাধ্যমে নতুন পাসওয়ার্ড সেট করুন">
      <ForgotPassword />
    </AuthCard>
  );
}
