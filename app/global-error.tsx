"use client";

import "./globals.css";

export default function GlobalError({ unstable_retry }: { unstable_retry: () => void }) {
  return (
    <html lang="bn">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h1 className="text-xl font-bold">কিছু একটা সমস্যা হয়েছে</h1>
        <button type="button" className="rounded-lg border border-border px-4 py-2" onClick={unstable_retry}>
          আবার চেষ্টা করুন
        </button>
      </body>
    </html>
  );
}
