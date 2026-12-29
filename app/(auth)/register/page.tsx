import { AuthCard } from "@/components/auth/auth-card";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata = { title: "নতুন অ্যাকাউন্ট" };

export default function Page() {
  return (
    <AuthCard title="নতুন অ্যাকাউন্ট" description="বিনামূল্যে প্রস্তুতি শুরু করুন">
      <RegisterForm />
    </AuthCard>
  );
}
