import { expect, test } from "bun:test";
import { isSealed, open, seal } from "@/lib/payload";

test("sealed data is unreadable and opens back", async () => {
  const value = { data: { stem: "বাংলাদেশের রাজধানী কোনটি?".repeat(2000) } };
  const sealed = await seal(JSON.stringify(value));
  expect(isSealed(sealed)).toBe(true);
  expect(sealed.enc).not.toContain("রাজধানী");
  expect(await open(sealed)).toEqual(value);
  expect((await seal("{}")).enc).not.toBe((await seal("{}")).enc);
});
