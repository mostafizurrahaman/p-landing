import { expect, test } from "bun:test";
import { changePasswordSchema, practiceSchema, registerSchema } from "@/lib/schemas";

const user = { name: "রহিম", email: "a@b.com", phone: "01712345678", password: "Abcdef1!" };

test("registration rules match the backend", () => {
  expect(registerSchema.safeParse(user).success).toBe(true);
  expect(registerSchema.safeParse({ ...user, phone: "01212345678" }).success).toBe(false);
  expect(registerSchema.safeParse({ ...user, password: "abcdefgh" }).success).toBe(false);
});

test("new password must differ", () => {
  expect(changePasswordSchema.safeParse({ oldPassword: "Abcdef1!", newPassword: "Abcdef1!" }).success).toBe(false);
});

test("practice needs a subject or a category", () => {
  const base = { totalQuestions: 10, durationMins: 10 };
  expect(practiceSchema.safeParse({ ...base, subject: "", category: "" }).success).toBe(false);
  expect(practiceSchema.safeParse({ ...base, subject: "x", category: "" }).success).toBe(true);
});
