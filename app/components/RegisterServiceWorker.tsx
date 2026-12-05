"use client";

import { useEffect } from "react";

// Registers /sw.js in production only, so `next dev` never serves stale files.
export default function RegisterServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* installability is a bonus; the site works fine without it */
    });
  }, []);
  return null;
}
