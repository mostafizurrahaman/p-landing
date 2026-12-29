import { Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/states";
import { Card, CardContent } from "@/components/ui/card";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, hasContact, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "যোগাযোগ",
  description: `${SITE.name}-এর সাথে যোগাযোগ করুন।`,
  path: "/contact",
  // an empty contact page is not worth indexing
  noIndex: !hasContact,
});

const ITEMS = [
  { icon: Mail, label: "ইমেইল", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: "ফোন", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "ঠিকানা", value: CONTACT.address },
].filter((item) => item.value);

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Breadcrumbs items={[{ name: "যোগাযোগ", path: "/contact" }]} />
      <PageHeader title="যোগাযোগ" description="প্রশ্ন, মতামত বা সমস্যার কথা আমাদের জানান।" />
      {!hasContact ? (
        <EmptyState title="যোগাযোগের তথ্য শিগগিরই যোগ করা হবে" />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {ITEMS.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <Card>
                <CardContent className="space-y-2">
                  <Icon aria-hidden="true" className="size-6 text-primary" />
                  <h2 className="text-sm text-muted-foreground">{label}</h2>
                  {href ? (
                    <a href={href} className="font-medium break-all underline underline-offset-4">{value}</a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
