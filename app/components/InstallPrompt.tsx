"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// A small, quiet "Install app" pill in the bottom-right corner.
//  - Chrome / Edge / Android: appears when the browser says the site can be
//    installed, and installs it in one tap.
//  - iPhone / iPad Safari has no install API, so it shows how to do it by hand.
// It waits until the intro has played, never shows inside the installed app,
// and the ✕ hides it for 30 days. Nothing else on the page moves.
type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const KEY = "ahadu-install-dismissed";
const HIDE_DAYS = 30;
const SHOW_AFTER_MS = 6000; // the splash is ~3.4s; let the page settle first

function recentlyDismissed(): boolean {
  try {
    const t = Number(localStorage.getItem(KEY));
    return Boolean(t) && Date.now() - t < HIDE_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

export default function InstallPrompt() {
  const pathname = usePathname() ?? "";
  const [deferred, setDeferred] = useState<InstallEvent | null>(null);
  const [iosHint, setIosHint] = useState(false);
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;
    if (standalone || recentlyDismissed()) {
      setHidden(true);
      return;
    }

    const ua = navigator.userAgent;
    const isIos = /iphone|ipad|ipod/i.test(ua);
    const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);
    if (isIos && isSafari) setIosHint(true);

    const onPrompt = (e: Event) => {
      e.preventDefault(); // keep the browser's own mini-bar from also popping up
      setDeferred(e as InstallEvent);
    };
    const onInstalled = () => setHidden(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    const timer = setTimeout(() => setReady(true), SHOW_AFTER_MS);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  function dismiss() {
    setHidden(true);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* private mode: it just comes back next visit */
    }
  }

  async function install() {
    if (!deferred) return;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    setDeferred(null);
    if (outcome === "accepted") setHidden(true);
    else dismiss();
  }

  if (hidden || !ready || pathname.startsWith("/admin")) return null;
  if (!deferred && !iosHint) return null;

  return (
    <div
      className="fixed right-3 z-30 flex items-center gap-1 rounded-full border border-[#3b6384] bg-[#0f3350]/90 py-1 pl-4 pr-1 font-body text-xs tracking-wide text-[#d8cbb0] backdrop-blur-sm"
      style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
      role="region"
      aria-label="Install the AHADU app"
    >
      {deferred ? (
        <button
          type="button"
          onClick={install}
          className="py-1.5 pr-2 transition-colors hover:text-[#c9a66b]"
        >
          Install app
        </button>
      ) : (
        <span className="py-1.5 pr-2">
          Install: tap <span aria-hidden="true">⎙</span> Share, then Add to Home Screen
        </span>
      )}
      <button
        type="button"
        onClick={dismiss}
        aria-label="Hide install prompt"
        className="flex h-7 w-7 items-center justify-center rounded-full text-[#96876f] transition-colors hover:text-[#f1e9d8]"
      >
        <span aria-hidden="true">✕</span>
      </button>
    </div>
  );
}
