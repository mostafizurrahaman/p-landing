const BN = "bn-BD";

export const bnNumber = (value: number | null | undefined) =>
  new Intl.NumberFormat(BN, { maximumFractionDigits: 2 }).format(value ?? 0);

/** Years must not get a thousands separator. */
export const bnDigits = (value: string | number) =>
  String(value).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]!);

export const bnDate = (value?: string | Date | null) =>
  value
    ? new Intl.DateTimeFormat(BN, { dateStyle: "long", timeZone: "Asia/Dhaka" }).format(
        new Date(value),
      )
    : "—";

export const bnDateTime = (value?: string | Date | null) =>
  value
    ? new Intl.DateTimeFormat(BN, {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Dhaka",
      }).format(new Date(value))
    : "—";

export const bnDuration = (totalSeconds: number) => {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return bnDigits(h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`);
};
