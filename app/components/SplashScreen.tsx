"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// One glyph, one element. The bottom-to-top reveal is a single CSS mask that
// slides up over the image (see .splash-glyph in globals.css) — no stack of
// duplicated <img> slices and no per-slice timers.
const REVEAL_MS = 1400; // keep in sync with .splash-glyph in globals.css
const START_DELAY_MS = 100;
const HOLD_MS = 300; // let the finished mark sit for a beat
const FADE_MS = 500; // whole-splash fade out

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [fadingOut, setFadingOut] = useState(false);

  // Hero passes a fresh onComplete every render, and it re-renders on every
  // mouse move (cursor glow). Keep the latest callback in a ref and run the
  // timers exactly once, or each mouse move would restart them.
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      onCompleteRef.current();
      return;
    }

    const fadeAt = START_DELAY_MS + REVEAL_MS + HOLD_MS;
    const startFadeOut = setTimeout(() => setFadingOut(true), fadeAt);
    const finish = setTimeout(() => onCompleteRef.current(), fadeAt + FADE_MS);
    return () => {
      clearTimeout(startFadeOut);
      clearTimeout(finish);
    };
  }, []);

  // Tap, click or any key skips: fade out quickly, then hand over to the page.
  function skip() {
    if (fadingOut) return;
    setFadingOut(true);
    setTimeout(() => onCompleteRef.current(), 250);
  }

  useEffect(() => {
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fadingOut]);

  return (
    <div
      onClick={skip}
      role="presentation"
      title="Tap to skip"
      className={`fixed inset-0 z-50 bg-black flex items-center justify-center cursor-pointer transition-opacity duration-500 ease-out ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* warm dark-gold ambient glow behind the mark */}
      <div
        className="splash-glow pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 520px 580px at center, rgba(90,64,24,0.55) 0%, rgba(50,34,12,0.35) 35%, rgba(20,13,5,0.15) 60%, rgba(0,0,0,0) 85%)",
        }}
      />

      <div className="splash-glyph relative" style={{ width: 380, height: 448 }}>
        <Image
          src="/images/splash/glyph.webp"
          alt="AHADU"
          fill
          sizes="380px"
          priority
          className="object-contain"
        />
      </div>
    </div>
  );
}
