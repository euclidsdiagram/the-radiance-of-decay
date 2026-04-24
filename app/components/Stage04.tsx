"use client";

import { useEffect, useRef, useState } from "react";
import Flatline from "./Flatline";

export default function Stage04() {
  const driverRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = driverRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = rect.height - vh;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / scrollable));
      setProgress(p);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Panel A (IRREVERSIBLE + −69%) visible 0 → 0.55, fades to 0 by 0.70
  const aOpacity =
    progress < 0.55 ? 1 : Math.max(0, 1 - (progress - 0.55) / 0.15);
  // Panel B (Flatline) arrives 0.50 → 1.0 at 0.65
  const bOpacity =
    progress < 0.5 ? 0 : Math.min(1, (progress - 0.5) / 0.15);
  const flatlineActive = bOpacity > 0.5;

  return (
    <section
      ref={driverRef}
      id="stage-04"
      className="relative border-t-2 border-border bg-ink"
      style={{ height: "260vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Panel A — IRREVERSIBLE / −69% */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 md:px-10"
          style={{
            opacity: aOpacity,
            transition: "opacity 200ms linear",
            pointerEvents: aOpacity > 0.1 ? "auto" : "none",
          }}
          aria-hidden={aOpacity < 0.1 ? "true" : undefined}
        >
          <h2 className="font-display display-trim text-[11vw] md:text-[8.5vw] uppercase leading-[0.88] text-bone text-center">
            IRREVERSIBLE
          </h2>
          <p className="serif mt-8 text-xl md:text-2xl italic text-bone/75 max-w-2xl mx-auto leading-[1.3] text-center">
            Of vertebrate populations recorded at the birth of any present
            reader,
          </p>
          <p className="font-display display-trim text-[22vw] md:text-[18vw] leading-none tabular-nums mt-10 text-center">
            <span className="text-outline-bone">−69</span>
            <span className="text-outline-bone">%</span>
          </p>
          <p className="font-mono text-[11px] md:text-xs tracking-[0.35em] uppercase text-bone/55 mt-8">
            remains.
          </p>
        </div>

        {/* Panel B — Flatline ECG */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 md:px-10"
          style={{
            opacity: bOpacity,
            transition: "opacity 200ms linear",
            pointerEvents: bOpacity > 0.1 ? "auto" : "none",
          }}
          aria-hidden={bOpacity < 0.1 ? "true" : undefined}
        >
          <p className="serif text-xl md:text-2xl italic text-bone/70 max-w-2xl mx-auto leading-[1.3] text-center mb-10">
            And the pulse, dragged to a horizon.
          </p>
          <div className="w-full max-w-6xl">
            <Flatline active={flatlineActive} />
          </div>
        </div>
      </div>
    </section>
  );
}
