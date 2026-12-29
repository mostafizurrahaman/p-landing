"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormError } from "@/components/auth/form-error";
import { FormField } from "@/components/common/form-field";
import { SubmitButton } from "@/components/common/submit-button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useStartPracticeMutation } from "@/lib/api/learning.api";
import type { Category, Subject } from "@/lib/api/types";
import { practiceSchema, type PracticeValues } from "@/lib/schemas";

export function PracticeForm({ preset, subjects, categories }: { preset: string; subjects: Subject[]; categories: Category[] }) {
  const router = useRouter();
  const [start, { error, isLoading }] = useStartPracticeMutation();
  const { register, handleSubmit, control, formState: { errors } } = useForm<PracticeValues>({
    resolver: zodResolver(practiceSchema),
    defaultValues: { subject: preset, category: "", totalQuestions: 10, durationMins: 10 },
  });
  const subject = useWatch({ control, name: "subject" });

  const onSubmit = handleSubmit(async ({ subject, category, ...rest }) => {
    const result = await start({ ...rest, ...(subject && { subject }), ...(category && { category }) });
    if (result.data) router.push(`/dashboard/exam/${result.data.attemptId}`);
  });

  return (
    <Card className="max-w-lg">
      <CardContent>
        <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
          <FormError error={error} />
          <FormField label="বিষয়" error={errors.subject?.message}>
            <NativeSelect className="w-full" {...register("subject")} value={subject} >
              <NativeSelectOption value="">বাছাই করুন</NativeSelectOption>
              {subjects.map((s) => <NativeSelectOption key={s.subjectId} value={s.subjectId}>{s.nameBn}</NativeSelectOption>)}
            </NativeSelect>
          </FormField>
          <FormField label="ক্যাটাগরি (ঐচ্ছিক)">
            <NativeSelect className="w-full" {...register("category")}>
              <NativeSelectOption value="">যেকোনো</NativeSelectOption>
              {categories.map((c) => <NativeSelectOption key={c.categoryId} value={c.categoryId}>{c.nameBn}</NativeSelectOption>)}
            </NativeSelect>
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="প্রশ্ন সংখ্যা" error={errors.totalQuestions?.message}>
              <Input type="number" min={1} max={100} {...register("totalQuestions", { valueAsNumber: true })} />
            </FormField>
            <FormField label="সময় (মিনিট)" error={errors.durationMins?.message}>
              <Input type="number" min={1} max={180} {...register("durationMins", { valueAsNumber: true })} />
            </FormField>
          </div>
          <SubmitButton loading={isLoading} className="w-full">পরীক্ষা শুরু করুন</SubmitButton>
        </form>
      </CardContent>
    </Card>
  );
}
