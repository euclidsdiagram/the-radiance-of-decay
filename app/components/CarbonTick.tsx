"use client";

import { useEffect, useRef, useState } from "react";

// Global CO2 emissions run ~1,174 tons/second. We tick every 80ms with
// ~90–130 tons per tick for a credible live rhythm.
const BASE = 412_894_201;

// Every 100k boundary crossed, the digit group flinches — a tiny delight for
// the patient viewer, silent to the casual scroller.
const SHUDDER_GROUP = 100_000;

export default function CarbonTick() {
  const [n, setN] = useState(BASE);
  const [shudder, setShudder] = useState(false);
  const shudderTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = setInterval(() => {
      setN((prev) => {
        const next = prev + 90 + Math.floor(Math.random() * 40);
        if (
          Math.floor(prev / SHUDDER_GROUP) !==
          Math.floor(next / SHUDDER_GROUP)
        ) {
          setShudder(true);
          if (shudderTimer.current) clearTimeout(shudderTimer.current);
          shudderTimer.current = setTimeout(() => setShudder(false), 200);
        }
        return next;
      });
    }, 80);
    return () => {
      clearInterval(id);
      if (shudderTimer.current) clearTimeout(shudderTimer.current);
    };
  }, []);

  return (
    <span
      className={`tabular-nums inline-block ${shudder ? "shudder" : ""}`}
    >
      {n.toLocaleString("en-US")}
    </span>
  );
}
