import { PageHeader } from "@/components/common/page-header";
import { LoadError } from "@/components/dashboard/load-error";
import { PasswordForm } from "@/components/dashboard/password-form";
import { Card, CardContent } from "@/components/ui/card";
import type { Me } from "@/lib/api/types";
import { userFetch } from "@/lib/api/user-server";
import { bnDate } from "@/lib/format";

export const metadata = { title: "প্রোফাইল" };

export default async function Page() {
  const { data: user, error } = await userFetch<Me>("/user/me");
  return (
    <>
      <PageHeader title="প্রোফাইল" />
      {!user ? (
        <LoadError message={error!} />
      ) : (
        <Card className="max-w-lg">
          <CardContent>
            <dl className="grid gap-3">
              {[["নাম", user.name], ["ইমেইল", user.email], ["মোবাইল", user.phone], ["যোগ দিয়েছেন", bnDate(user.createdAt)]].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-medium break-all">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      )}
      <PasswordForm />
    </>
  );
}
