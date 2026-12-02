"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import AhaduGlyph from "./AhaduGlyph";

// false = the existing 3D gold mark (public/images/splash/glyph.webp)
// true  = the flat matte vector mark in AhaduGlyph.tsx (needs a real path first)
const USE_VECTOR_GLYPH = false;

// Timeline (keep REVEAL_* in sync with .splash-glyph-reveal in globals.css):
//   0.10s  wipe starts          1.50s  mark fully drawn
//   1.80s  held for 0.30s, then the black curtain lifts away
//   2.40s  hero underneath is fully uncovered     => ~2.4s total
const REVEAL_DELAY_MS = 100;
const REVEAL_MS = 1400;
const HOLD_MS = 300;
const EXIT_MS = 600;
const SKIP_EXIT_MS = 350;

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"intro" | "exit">("intro");
  const [fast, setFast] = useState(false);

  // Hero passes a fresh onComplete every render (it re-renders on mouse move),
  // so keep the latest in a ref and run the timers once.
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const exitingRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  function beginExit(quick: boolean) {
    if (exitingRef.current) return;
    exitingRef.current = true;
    timersRef.current.forEach(clearTimeout);
    setFast(quick);
    setPhase("exit");
    timersRef.current = [
      setTimeout(() => onCompleteRef.current(), (quick ? SKIP_EXIT_MS : EXIT_MS) + 50),
    ];
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onCompleteRef.current();
      return;
    }
    timersRef.current = [
      setTimeout(() => beginExit(false), REVEAL_DELAY_MS + REVEAL_MS + HOLD_MS),
    ];
    // any key press or scroll skips, like a click or tap
    const skip = () => beginExit(true);
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    return () => {
      timersRef.current.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exiting = phase === "exit";
  const exitMs = fast ? SKIP_EXIT_MS : EXIT_MS;

  return (
    // The black curtain: lifts upward to uncover the hero photo beneath.
    <div
      onClick={() => beginExit(true)}
      role="presentation"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black cursor-pointer"
      style={{
        transform: exiting ? "translateY(-100%)" : "translateY(0)",
        transition: `transform ${exitMs}ms cubic-bezier(0.76, 0, 0.24, 1)`,
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      {!USE_VECTOR_GLYPH && (
        <div
          className="splash-glow pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 520px 580px at center, rgba(90,64,24,0.55) 0%, rgba(50,34,12,0.35) 35%, rgba(20,13,5,0.15) 60%, rgba(0,0,0,0) 85%)",
          }}
        />
      )}

      {/* the mark fades out first, a beat before the curtain clears it */}
      <div
        style={{
          opacity: exiting ? 0 : 1,
          transition: `opacity ${fast ? 150 : 300}ms ease-out`,
          // the glow lives on this wrapper, not on the clipped child, so the
          // wipe can't slice it off at the box edge
          filter: USE_VECTOR_GLYPH ? "none" : "drop-shadow(0 0 24px rgba(224,180,110,0.35))",
        }}
      >
        {USE_VECTOR_GLYPH ? (
          <AhaduGlyph className="splash-glyph-reveal h-[240px] w-auto sm:h-[300px]" />
        ) : (
          <div
            className="splash-glyph-reveal relative"
            style={{ width: "min(380px, 90vw)", aspectRatio: "380 / 448" }}
          >
            <Image
              src="/images/splash/glyph.webp"
              alt="AHADU"
              fill
              sizes="380px"
              priority
              className="object-contain"
            />
          </div>
        )}
      </div>

      {/* quiet skip control; clicking anywhere also skips */}
      <button
        type="button"
        aria-label="Skip intro"
        onClick={(e) => {
          e.stopPropagation();
          beginExit(true);
        }}
        className="absolute left-1/2 -translate-x-1/2 px-4 py-3 font-body text-[11px] uppercase tracking-[0.25em] text-white/40 transition-colors duration-300 hover:text-white/90 focus-visible:text-white/90 focus-visible:outline-none"
        style={{
          bottom: "calc(2rem + env(safe-area-inset-bottom, 0px))",
          opacity: exiting ? 0 : undefined,
        }}
      >
        Skip
      </button>
    </div>
  );
}
