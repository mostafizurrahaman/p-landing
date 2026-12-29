export const SITE = {
  name: "প্রস্তুতি",
  nameEn: "Prostuti",
  tagline: "বিসিএস, ব্যাংক ও সরকারি চাকরির প্রস্তুতি",
  description:
    "বিসিএস, ব্যাংক জব, প্রাথমিক শিক্ষক নিয়োগসহ সরকারি চাকরির প্রস্তুতি নিন বাংলায় — বিষয়ভিত্তিক অনুশীলন, মডেল টেস্ট, লাইভ পরীক্ষা ও বিগত সালের প্রশ্ন।",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
} as const;

/** Shown on the contact page. Only what is set appears; nothing is made up. */
export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",
};
export const hasContact = Object.values(CONTACT).some(Boolean);

export const LEGAL_LINKS = [
  { href: "/contact", label: "যোগাযোগ" },
  { href: "/privacy", label: "গোপনীয়তা নীতি" },
  { href: "/terms", label: "শর্তাবলি" },
] as const;

export const NAV_LINKS = [
  { href: "/categories", label: "ক্যাটাগরি" },
  { href: "/subjects", label: "বিষয়সমূহ" },
  { href: "/question-bank", label: "প্রশ্নব্যাংক" },
  { href: "/blog", label: "ব্লগ" },
  { href: "/job-circulars", label: "চাকরির খবর" },
] as const;
