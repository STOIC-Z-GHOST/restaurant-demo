"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SplashScreen from "./SplashScreen";
import { splashState } from "./splashState";

const NAV = [
  { label: "Reservations", href: "/reservations" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
];

export default function Hero() {
  const [showSplash, setShowSplash] = useState(!splashState.shown);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      setCursor({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // The page always renders; the splash is only an overlay on top of it
  // (it's position:fixed). That way crawlers and link-preview bots, which
  // read the server HTML, get the real heading, tagline and nav instead of
  // an image-only splash.
  return (
    <main className="relative min-h-screen overflow-hidden bg-black flex flex-col items-center justify-center">
      {showSplash && (
        <SplashScreen
          onComplete={() => {
            splashState.shown = true;
            setShowSplash(false);
          }}
        />
      )}

      {/* real photo background */}
      <Image
        src="/images/hero-bg.webp"
        alt=""
        fill
        priority
        className="object-cover"
      />

      {/* darkening overlay so the wordmark and nav stay legible over the photo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,6,3,0.55) 0%, rgba(8,6,3,0.42) 30%, rgba(8,6,3,0.6) 55%, rgba(6,5,3,0.8) 100%)",
        }}
      />

      {/* cursor-following glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-300 ease-out"
        style={{
          background: `radial-gradient(circle 420px at ${cursor.x}% ${cursor.y}%, rgba(224,180,110,0.14) 0%, rgba(224,180,110,0) 70%)`,
        }}
      />

      {/* vignette to keep focus centered */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* the woven border down both edges, like the front panel of a dress */}
      <div aria-hidden="true" className="band-v pointer-events-none absolute inset-y-0 left-0 z-[5] w-[22px] sm:w-[28px]" />
      <div aria-hidden="true" className="band-v pointer-events-none absolute inset-y-0 right-0 z-[5] w-[22px] sm:w-[28px] -scale-x-100" />

      <div className="relative z-10 flex flex-col items-center px-6">
        <h1
          className="font-display font-semibold text-[clamp(2.5rem,8vw,5.5rem)] tracking-[0.2em] text-foreground-strong"
          style={{
            textShadow: "0 0 40px rgba(224,180,110,0.35), 0 0 90px rgba(0,0,0,0.6)",
          }}
        >
          AHADU
        </h1>
        {/* the name in Ge'ez script, small and quiet */}
        <p
          lang="am"
          className="mt-1 font-ethiopic text-lg sm:text-xl tracking-[0.35em] text-[#c9a66b]"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}
        >
          አሐዱ
        </p>

        {/* Tagline. Sits over bright marble veins and pendant lights that are
            close to its own gold, so it gets (1) a pale cream colour instead of
            gold, (2) a heavier weight, (3) a dark halo on the glyphs and (4) a
            soft dark scrim behind the whole block. On phones it breaks after the
            first sentence and is centred, to match the wordmark and nav. */}
        <div className="relative mt-6 max-w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-5 -z-10 rounded-[50%] bg-[rgba(6,5,3,0.55)] blur-xl"
          />
          <p
            className="text-center text-balance font-serif italic font-medium text-xl sm:text-2xl leading-snug tracking-wide text-[#F3EBDA]"
            style={{
              textShadow:
                "0 1px 2px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.85), 0 0 32px rgba(0,0,0,0.6)",
            }}
          >
            <span className="block sm:inline">Buna, roasted and poured at the table.</span>{" "}
            <span className="block sm:inline">Weekend brunch. Dinner until late.</span>
          </p>
        </div>

        <nav className="mt-14 flex flex-col items-center gap-7">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative inline-block font-display font-medium text-sm sm:text-base tracking-[0.3em] text-[#EDE6D6] transition-colors duration-300 hover:text-[#F6EFE0] focus-visible:text-[#F6EFE0] focus-visible:outline-none"
              style={{ textShadow: "0 1px 8px rgba(0,0,0,0.75)" }}
            >
              {item.label.toUpperCase()}
              {/* hairline that draws in from the left; right inset cancels the
                  trailing letter-spacing so it lines up with the last letter */}
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-0 right-[0.3em] h-px origin-left scale-x-0 bg-[#c9a66b] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
