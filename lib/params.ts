export const pageNumber = (value: string | string[] | undefined) => {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n < 10_000 ? n : 1;
};
