import { z } from "zod";

export const practiceSchema = z
  .object({
    subject: z.string(),
    category: z.string(),
    totalQuestions: z.number("সংখ্যা লিখুন").int().min(1, "কমপক্ষে ১টি").max(100, "সর্বোচ্চ ১০০টি"),
    durationMins: z.number("সংখ্যা লিখুন").int().min(1, "কমপক্ষে ১ মিনিট").max(180, "সর্বোচ্চ ১৮০ মিনিট"),
  })
  .refine((v) => v.subject || v.category, {
    path: ["subject"],
    message: "একটি বিষয় অথবা ক্যাটাগরি বাছাই করুন",
  });

export type PracticeValues = z.infer<typeof practiceSchema>;
