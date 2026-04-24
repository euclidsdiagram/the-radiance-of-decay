"use client";

import { useEffect, useRef, useState } from "react";

// ECG trace: baseline → 5 beats losing amplitude and rhythm → long flatline.
// The pen draws over ~8s with a decelerating ease, so the heartbeats go by
// quickly and the flatline drags on.
const ECG_PATH =
  "M 0 50 L 120 50 L 148 50 L 152 44 L 158 50 L 168 56 L 172 12 L 178 86 L 190 46 L 205 50 " +
  "L 350 50 L 388 50 L 392 44 L 398 50 L 408 56 L 412 14 L 418 84 L 430 46 L 445 50 " +
  "L 595 50 L 635 50 L 640 46 L 648 50 L 658 54 L 662 22 L 668 76 L 680 48 L 695 50 " +
  "L 830 50 L 868 50 L 874 48 L 882 50 L 890 52 L 894 32 L 900 68 L 912 49 L 925 50 " +
  "L 1060 50 L 1108 50 L 1114 49 L 1120 50 L 1128 51 L 1132 42 L 1138 58 L 1152 50 L 1170 50 " +
  "L 2000 50";

type Props = {
  // Controlled mode: when set, the sequence fires on the rising edge of true.
  // When undefined, the component falls back to its own IntersectionObserver.
  active?: boolean;
};

export default function Flatline({ active }: Props = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [decayed, setDecayed] = useState(false);

  useEffect(() => {
    const mq =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    if (mq && mq.matches) {
      startedRef.current = true;
      setStarted(true);
      setDone(true);
      setDecayed(true);
      return;
    }

    let captionTimer: ReturnType<typeof setTimeout> | undefined;
    let decayTimer: ReturnType<typeof setTimeout> | undefined;

    const trigger = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setStarted(true);
      captionTimer = setTimeout(() => setDone(true), 8000 + 2600);
      // 15s latent color decay after the caption lands — a quiet memory-fade.
      decayTimer = setTimeout(() => setDecayed(true), 8000 + 2600 + 1000);
    };

    if (active !== undefined) {
      if (active) trigger();
      return () => {
        if (captionTimer) clearTimeout(captionTimer);
        if (decayTimer) clearTimeout(decayTimer);
      };
    }

    // Uncontrolled: intersection observer
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            trigger();
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (captionTimer) clearTimeout(captionTimer);
      if (decayTimer) clearTimeout(decayTimer);
    };
  }, [active]);

  return (
    <div
      ref={ref}
      className="w-full flex flex-col items-center gap-10 pb-20 pt-4"
    >
      <svg
        viewBox="0 0 2000 100"
        preserveAspectRatio="none"
        className="w-full h-[120px] md:h-[180px]"
        aria-hidden
      >
        <path
          d={ECG_PATH}
          pathLength={1000}
          fill="none"
          stroke={decayed ? "#6a6867" : "#e5e2e1"}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 1000,
            strokeDashoffset: started ? 0 : 1000,
            transition: started
              ? "stroke-dashoffset 8s cubic-bezier(0.2, 0.85, 0.2, 1), stroke 15s linear"
              : "none",
          }}
        />
      </svg>
      <p
        className={`font-mono text-[11px] md:text-xs uppercase tracking-[0.3em] text-bone/70 transition-opacity duration-[2200ms] ease-out ${
          done ? "opacity-100" : "opacity-0"
        }`}
      >
        the pulse was last recorded in 1850.
      </p>
    </div>
  );
}
