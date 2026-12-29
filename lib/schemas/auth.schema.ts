import { z } from "zod";

const email = z.string().trim().min(1, "ইমেইল লিখুন").pipe(z.email("সঠিক ইমেইল লিখুন"));

// same rules as the backend
export const newPassword = z
  .string()
  .min(8, "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে")
  .regex(/[a-z]/, "অন্তত একটি ছোট হাতের ইংরেজি অক্ষর দিন")
  .regex(/[A-Z]/, "অন্তত একটি বড় হাতের ইংরেজি অক্ষর দিন")
  .regex(/\d/, "অন্তত একটি সংখ্যা দিন")
  .regex(/[@$!%*?&]/, "অন্তত একটি বিশেষ চিহ্ন দিন (@ $ ! % * ? &)");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "পাসওয়ার্ড লিখুন"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "আপনার নাম লিখুন").max(80, "নামটি অনেক বড়"),
  email,
  phone: z.string().trim().regex(/^01[3-9]\d{8}$/, "১১ সংখ্যার সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)"),
  password: newPassword,
});

export const otpSchema = z.object({
  otp: z.string().trim().regex(/^\d{6}$/, "৬ সংখ্যার কোডটি লিখুন"),
});

export const emailSchema = z.object({ email });
export const resetSchema = z.object({ password: newPassword });
export const changePasswordSchema = z
  .object({ oldPassword: z.string().min(1, "বর্তমান পাসওয়ার্ড লিখুন"), newPassword })
  .refine((v) => v.oldPassword !== v.newPassword, {
    path: ["newPassword"],
    message: "আগের পাসওয়ার্ড আবার ব্যবহার করা যাবে না",
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
