/** Known backend messages (they are English) in Bangla. */
const MESSAGES: [RegExp, string][] = [
  [/credential not matched/i, "ইমেইল বা পাসওয়ার্ড সঠিক নয়।"],
  [/user not found/i, "এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি।"],
  [/email already in use/i, "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে।"],
  [/phone number already in use/i, "এই মোবাইল নম্বরটি আগেই ব্যবহার করা হয়েছে।"],
  [/not verified yet|verify your account/i, "আপনার অ্যাকাউন্ট এখনো যাচাই করা হয়নি।"],
  [/already been verified/i, "অ্যাকাউন্টটি আগেই যাচাই করা হয়েছে। লগইন করুন।"],
  [/blocked/i, "আপনার অ্যাকাউন্টটি ব্লক করা হয়েছে।"],
  [/has been deleted/i, "অ্যাকাউন্টটি মুছে ফেলা হয়েছে।"],
  [/otp.*(invalid|incorrect|wrong)|(invalid|incorrect|wrong).*otp/i, "কোডটি সঠিক নয়।"],
  [/otp.*expired/i, "কোডের মেয়াদ শেষ হয়েছে। নতুন কোড নিন।"],
  [/before requesting another otp/i, "নতুন কোড নিতে একটু অপেক্ষা করুন।"],
  [/reuse same password/i, "আগের পাসওয়ার্ড আবার ব্যবহার করা যাবে না।"],
  [/not started yet/i, "পরীক্ষাটি এখনো শুরু হয়নি।"],
  [/window for this live exam has closed/i, "এই লাইভ পরীক্ষার সময় শেষ হয়ে গেছে।"],
  [/retakes are not allowed/i, "লাইভ পরীক্ষায় একবারই অংশ নেওয়া যায়।"],
  [/no configured questions/i, "এই পরীক্ষায় এখনো কোনো প্রশ্ন যোগ করা হয়নি।"],
  [/not enough published questions/i, "বাছাই করা বিষয়ে যথেষ্ট প্রশ্ন নেই। প্রশ্নের সংখ্যা কমিয়ে চেষ্টা করুন।"],
  [/until the live exam window ends/i, "লাইভ পরীক্ষা শেষ হওয়ার পর সমাধান দেখা যাবে।"],
  [/leaderboard is hidden/i, "লাইভ পরীক্ষা শেষ হওয়ার পর মেধাতালিকা দেখা যাবে।"],
  [/time has expired/i, "পরীক্ষার সময় শেষ হয়ে গেছে।"],
  [/already bookmarked|already exists/i, "আগেই সংরক্ষণ করা আছে।"],
];

const BY_STATUS: Record<number, string> = {
  400: "দেওয়া তথ্যে ভুল আছে। আবার যাচাই করুন।",
  401: "আপনার সেশন শেষ হয়েছে। আবার লগইন করুন।",
  403: "এই কাজটি করার অনুমতি আপনার নেই।",
  404: "যা খুঁজছেন তা পাওয়া যায়নি।",
  409: "অনুরোধটি বর্তমান অবস্থার সাথে মিলছে না।",
  413: "ফাইলটি অনেক বড়।",
  429: "অনেক বেশি অনুরোধ করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।",
  503: "সার্ভারের সাথে সংযোগ করা যাচ্ছে না। কিছুক্ষণ পর চেষ্টা করুন।",
};

export const banglaMessage = (status: number | string | undefined, message?: string) => {
  const known = message && MESSAGES.find(([pattern]) => pattern.test(message));
  if (known) return known[1];
  if (typeof status === "number" && BY_STATUS[status]) return BY_STATUS[status];
  if (status === "FETCH_ERROR") return "ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।";
  return "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।";
};

/** Accepts an RTK Query error. */
export const errorMessage = (error: unknown) => {
  const e = error as { status?: number | string; data?: { message?: string } } | undefined;
  return banglaMessage(e?.status, e?.data?.message);
};
