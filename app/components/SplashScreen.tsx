"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

// The 3D gold mark is revealed like a pen stroke. An invisible white line is
// laid along the letter's centreline (one stroke up the stem, one around the
// bowl, a short one for the head) and drawn on with stroke-dashoffset. Those
// lines are an SVG <mask> over the real glyph.webp, so only the parts of the
// metal the "pen" has passed over are visible. The mask is blurred, so the
// leading tip of each stroke is a soft feathered edge rather than a hard cut.
//
// The strokes are 116 units wide on purpose: wider than the letter's thickest
// part, so the blur never eats the glyph's own crisp outline; the glyph's
// silhouette does the shaping. Coordinates are in the glyph.webp's own pixels.
const GLYPH_W = 718;
const GLYPH_H = 767;

// Timeline (keep in sync with the .splash-stroke-* rules in globals.css):
//   0.10s  pen starts at the base       1.90s  strokes finished (1.8s of drawing)
//   hold 0.25s, then the black curtain lifts away             => ~2.7s total
const REVEAL_DELAY_MS = 100;
const REVEAL_MS = 1800;
const HOLD_MS = 250;
const EXIT_MS = 550;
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
      {/* warm ambient glow behind the mark */}
      <div
        className="splash-glow pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 520px 580px at center, rgba(90,64,24,0.55) 0%, rgba(50,34,12,0.35) 35%, rgba(20,13,5,0.15) 60%, rgba(0,0,0,0) 85%)",
        }}
      />

      {/* the mark fades out first, a beat before the curtain clears it */}
      <div
        style={{
          opacity: exiting ? 0 : 1,
          transition: `opacity ${fast ? 150 : 300}ms ease-out`,
          filter: "drop-shadow(0 0 24px rgba(224,180,110,0.35))",
        }}
      >
        <svg
          viewBox={`0 0 ${GLYPH_W} ${GLYPH_H}`}
          role="img"
          aria-label="AHADU"
          style={{ width: "min(380px, 90vw)", height: "auto", display: "block" }}
        >
          <defs>
            {/* feathers the leading edge of every stroke */}
            <filter id="splash-soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="11" />
            </filter>
            <mask
              id="splash-reveal"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={GLYPH_W}
              height={GLYPH_H}
            >
              <g filter="url(#splash-soft)">
                {/* 1. up the stem, from the base to the tip of the head */}
          <path
            className="splash-stroke splash-stroke-a"
            pathLength={1}
            style={{ "--hide": 1.154, "--gap": 1.454 } as React.CSSProperties}
            d="M312 608C303.7 605.3 274.3 599.7 262 592C249.7 584.3 243.2 572.3 238 562C232.8 551.7 230.3 545.0 231 530C231.7 515.0 237.5 487.0 242 472C246.5 457.0 252.3 450.3 258 440C263.7 429.7 270.2 420.0 276 410C281.8 400.0 287.0 390.0 293 380C299.0 370.0 305.7 360.0 312 350C318.3 340.0 325.3 330.0 331 320C336.7 310.0 341.5 299.7 346 290C350.5 280.3 354.7 271.7 358 262C361.3 252.3 362.3 241.0 366 232C369.7 223.0 374.7 214.7 380 208C385.3 201.3 395.0 194.7 398 192"
          />
                {/* 2. around the bowl: right side, over the top, back into the stem */}
          <path
            className="splash-stroke splash-stroke-b"
            pathLength={1}
            style={{ "--hide": 1.153, "--gap": 1.453 } as React.CSSProperties}
            d="M312 608C323.3 607.7 359.3 609.7 380 606C400.7 602.3 419.7 596.7 436 586C452.3 575.3 467.3 556.3 478 542C488.7 527.7 494.7 515.3 500 500C505.3 484.7 508.0 465.3 510 450C512.0 434.7 513.7 420.0 512 408C510.3 396.0 506.0 386.0 500 378C494.0 370.0 486.0 364.3 476 360C466.0 355.7 453.3 353.3 440 352C426.7 350.7 410.0 350.3 396 352C382.0 353.7 362.7 360.3 356 362"
          />
                {/* 3. the little hook on the head */}
          <path
            className="splash-stroke splash-stroke-c"
            pathLength={1}
            style={{ "--hide": 1.917, "--gap": 2.217 } as React.CSSProperties}
            d="M356 250C351.0 247.0 336.0 236.3 326 232C316.0 227.7 301.0 225.3 296 224"
          />
              </g>
            </mask>
          </defs>

          <image
            href="/images/splash/glyph.webp"
            width={GLYPH_W}
            height={GLYPH_H}
            mask="url(#splash-reveal)"
          />
        </svg>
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
