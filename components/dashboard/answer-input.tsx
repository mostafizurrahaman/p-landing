"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { RichText } from "@/components/common/rich-text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import type { AttemptQuestion, UserAnswer } from "@/lib/api/types";
import { optionHtml, textOnly } from "@/lib/html";

const choice = "flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 has-checked:border-primary has-checked:bg-accent";

export function AnswerInput({
  question,
  value,
  onChange,
}: {
  question: AttemptQuestion;
  value: UserAnswer;
  onChange: (value: UserAnswer) => void;
}) {
  const { details, questionType, mappingId } = question;
  if (!details) return <p className="text-destructive">প্রশ্নটি লোড করা যায়নি।</p>;

  if (details.options?.length) {
    const multi = questionType === "multi_mcq" || questionType === "multiple_mcq";
    const selected = Array.isArray(value) ? (value as string[]) : [];
    return (
      <fieldset className="space-y-2">
        <legend className="sr-only">উত্তর বাছাই করুন</legend>
        {details.options.map((option) => (
          <label key={option._id} className={choice}>
            <input
              type={multi ? "checkbox" : "radio"}
              name={mappingId}
              className="mt-2 accent-primary"
              checked={multi ? selected.includes(option._id) : value === option._id}
              onChange={(e) => {
                if (!multi) return onChange(option._id);
                const next = e.target.checked ? [...selected, option._id] : selected.filter((id) => id !== option._id);
                onChange(next.length ? next : null);
              }}
            />
            <RichText html={optionHtml(option.content)} />
          </label>
        ))}
        {!multi && value && (
          <Button type="button" variant="link" size="sm" onClick={() => onChange(null)}>উত্তর মুছুন</Button>
        )}
      </fieldset>
    );
  }

  if (details.matchingData) {
    const pairs = (Array.isArray(value) ? value : []) as { left: string; right: string }[];
    const { lefts, rights } = details.matchingData;
    // a <select> cannot show formatting, so the right side is listed with letters
    const letter = (i: number) => "কখগঘঙচছজঝঞ"[i] ?? String(i + 1);
    return (
      <div className="space-y-2">
        <ul className="space-y-1 rounded-lg bg-muted p-3">
          {rights.map((right, i) => (
            <li key={right} className="flex gap-2">
              <span className="font-semibold leading-8">{letter(i)}.</span>
              <RichText html={right} className="min-w-0" />
            </li>
          ))}
        </ul>
        {lefts.map((left) => (
          <div key={left} className="grid items-center gap-2 sm:grid-cols-2">
            <RichText html={left} className="min-w-0" />
            <NativeSelect
              className="w-full"
              aria-label={`${textOnly(left)} এর সাথে মিলান`}
              value={pairs.find((p) => p.left === left)?.right ?? ""}
              onChange={(e) => {
                const next = pairs.filter((p) => p.left !== left);
                if (e.target.value) next.push({ left, right: e.target.value });
                onChange(next.length ? next : null);
              }}
            >
              <NativeSelectOption value="">বাছাই করুন</NativeSelectOption>
              {rights.map((right, i) => (
                <NativeSelectOption key={right} value={right}>{`${letter(i)}. ${textOnly(right)}`}</NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        ))}
      </div>
    );
  }

  if (details.orderingItems) {
    const items = Array.isArray(value) ? (value as string[]) : details.orderingItems;
    const move = (from: number, to: number) => {
      const next = [...items];
      [next[from], next[to]] = [next[to]!, next[from]!];
      onChange(next);
    };
    return (
      <div className="space-y-2">
        <ol className="space-y-2">
          {items.map((item, i) => (
            <li key={item} className="flex items-center gap-2 rounded-lg border border-border p-2">
              <RichText html={item} className="min-w-0 flex-1" />
              <Button type="button" variant="outline" size="icon-sm" aria-label="উপরে নিন" disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowUp /></Button>
              <Button type="button" variant="outline" size="icon-sm" aria-label="নিচে নিন" disabled={i === items.length - 1} onClick={() => move(i, i + 1)}><ArrowDown /></Button>
            </li>
          ))}
        </ol>
        {value === null && (
          <Button type="button" variant="link" size="sm" onClick={() => onChange(items)}>এই ক্রমই উত্তর হিসেবে রাখুন</Button>
        )}
      </div>
    );
  }

  return (
    <Input
      aria-label="আপনার উত্তর"
      placeholder="উত্তর লিখুন"
      defaultValue={typeof value === "string" ? value : ""}
      onBlur={(e) => {
        const next = e.target.value.trim() || null;
        if (next !== value) onChange(next);
      }}
    />
  );
}
