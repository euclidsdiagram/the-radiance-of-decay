"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const LEFT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAs56fDl2WlGTSVzO5-wnimPYzbdX4SCvoYD1lDs-yLHGWV9e7d1QzJ1Lhxq0C7Aykz0me9lMnHu-Y6zkm-sxGFirwDzVnqwbpO82JE-CNeWPArXQ8koQ_l7h-lzti5KBSjScVtO5H3p_zQ-DX2uaxgPck9fJ6FSyWn6EoDNaSxEduEzvIQeg8ts0Ksp8GIzkqBcntyzJxWtZ1_042Va88rwVa8J2z5zlOl22GETUicRNEZBZPIYX-Xp6Sjv6GaGfwNPuSl8SZjnYE";
const RIGHT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBL9bQqXAfbiMsp80bhFQI-L5yh2BZotcJqRLeNEdrjYJr86Vo5CXoKwznDmzUUodS8-7IT5KpEWR9oHEHu77pNAHERUaWZy8UiwiFxQiMVeZbz7b3OEMWDrK6LgIjVYKQ36QUNHxAdlCZfzFmZG7Jpz9j7tDvticwFIxCtipKHrVhKe1eNSCgYrBjnlxWbGOtbjNYxGIhm5aeBNj7T_RQRPv0cavgKzqLEgePxkqfeymv2-1iPaNa3bxtmK81ftHIez_1zoGW_4uo";

const MIN = 2;
const MAX = 98;

export default function HorrorSlider() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState(50);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(MIN, Math.min(MAX, pct)));
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (draggingRef.current) updateFromClientX(e.clientX);
    };
    const onUp = () => {
      draggingRef.current = false;
      document.body.style.userSelect = "";
    };
    const onTouchMove = (e: TouchEvent) => {
      if (draggingRef.current && e.touches[0]) {
        updateFromClientX(e.touches[0].clientX);
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [updateFromClientX]);

  const startDrag = () => {
    draggingRef.current = true;
    document.body.style.userSelect = "none";
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    let step = 0;
    if (e.key === "ArrowLeft") step = -2;
    else if (e.key === "ArrowRight") step = 2;
    else if (e.key === "PageDown") step = -10;
    else if (e.key === "PageUp") step = 10;
    else if (e.key === "Home") {
      e.preventDefault();
      setPos(MIN);
      return;
    } else if (e.key === "End") {
      e.preventDefault();
      setPos(MAX);
      return;
    }
    if (step !== 0) {
      e.preventDefault();
      setPos((p) => Math.max(MIN, Math.min(MAX, p + step)));
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-[640px] md:h-[860px] w-full overflow-hidden mourner-cursor select-none"
    >
      {/* Right (smog / delivered) — full layer */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Same skyline under delivered conditions. Orange particulate at daytime."
          src={RIGHT_IMG}
          className="w-full h-full object-cover"
          style={{
            filter:
              "sepia(0.8) saturate(3) hue-rotate(-30deg) contrast(1.1) brightness(0.65)",
          }}
        />
        <div className="absolute inset-0 bg-[#ff3e00]/10 mix-blend-multiply" />
      </div>

      {/* Left (clean / pledged) — clipped layer */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Same skyline under the pledged atmospheric condition. Press-release weather."
          src={LEFT_IMG}
          className="w-full h-full object-cover grayscale opacity-90"
        />
      </div>

      {/* Naked floating labels — no containers */}
      <div className="absolute top-10 left-10 z-30 pointer-events-none">
        <p className="font-mono text-[10px] tracking-[0.3em] text-cyan/80 uppercase">
          STATE / PLEDGED
        </p>
        <p className="font-mono text-4xl md:text-5xl text-cyan mt-3 tabular-nums">
          AQI 012
        </p>
        <p className="font-mono text-[10px] text-cyan/60 mt-3 max-w-[16ch] uppercase tracking-wider">
          The press release.
        </p>
      </div>

      <div className="absolute top-10 right-10 z-30 text-right pointer-events-none">
        <p className="font-mono text-[10px] tracking-[0.3em] text-rust/90 uppercase">
          STATE / DELIVERED
        </p>
        <p className="font-mono text-4xl md:text-5xl text-rust mt-3 tabular-nums">
          AQI 482
        </p>
        <p className="font-mono text-[10px] text-rust/70 mt-3 max-w-[16ch] uppercase tracking-wider ml-auto">
          The atmospheric invoice.
        </p>
      </div>

      {/* Thin divider with tiny circle handle */}
      <div
        className="absolute top-0 bottom-0 z-40 pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div
          className="absolute top-0 bottom-0 left-0 w-px bg-rust"
          style={{ boxShadow: "0 0 12px rgba(255,62,0,0.35)" }}
        />
        <button
          type="button"
          role="slider"
          tabIndex={0}
          aria-label="Comparison divider between pledged and delivered atmospheric state"
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={Math.round(pos)}
          aria-orientation="horizontal"
          onMouseDown={(e) => {
            e.stopPropagation();
            startDrag();
          }}
          onTouchStart={(e) => {
            e.stopPropagation();
            startDrag();
          }}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-rust cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-bone focus:ring-offset-2 focus:ring-offset-ink"
          style={{ boxShadow: "0 0 20px rgba(255,62,0,0.8)" }}
        />
      </div>

      {/* Bottom caption — one line, no container, coroner voice */}
      <div className="absolute bottom-10 left-10 right-10 md:right-auto max-w-md z-30 pointer-events-none">
        <p className="font-mono text-base md:text-lg text-bone leading-snug">
          The bargain is not with the atmosphere. It is with quarterly reports.
        </p>
      </div>

      <p className="absolute bottom-10 right-10 z-30 font-mono text-[10px] tracking-[0.35em] text-bone/40 uppercase pointer-events-none hidden md:block">
        drag ←→ · arrow keys
      </p>
    </div>
  );
}
