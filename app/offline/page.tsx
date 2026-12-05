import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

// Shown by the service worker when there's no connection and the page
// you asked for hasn't been visited before.
export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#120e0a] px-6 text-center text-[#d8cbb0]">
      <h1 className="font-display text-4xl font-semibold tracking-[0.2em] text-[#f1e9d8]">
        AHADU
      </h1>
      <p lang="am" className="mt-1 font-ethiopic tracking-[0.35em] text-[#c9a66b]">
        አሐዱ
      </p>
      <p className="mt-8 font-serif text-2xl italic text-[#f3ebda]">
        You&apos;re offline right now.
      </p>
      <p className="mt-3 max-w-sm font-body text-[15px] leading-relaxed">
        Pages you&apos;ve already opened still work. For the rest, and to book a
        table, reconnect and try again.
      </p>
      <Link
        href="/"
        className="mt-8 border-b border-[#c9a66b] pb-1 font-display text-sm uppercase tracking-[0.25em] text-[#c9a66b]"
      >
        Try again
      </Link>
    </main>
  );
}
