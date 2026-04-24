"use client";

import { useEffect, useState } from "react";

const STAGES = [
  { id: "stage-01", num: "01", label: "DENIAL" },
  { id: "stage-02", num: "02", label: "ANGER" },
  { id: "stage-03", num: "03", label: "BARGAINING" },
  { id: "stage-04", num: "04", label: "DEPRESSION" },
  { id: "stage-05", num: "05", label: "ACCEPTANCE" },
];

export default function StageIndicator() {
  const [active, setActive] = useState<string>("stage-01");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = STAGES
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visibility = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.intersectionRatio);
        }
        let topId = STAGES[0].id;
        let topRatio = -1;
        for (const { id } of STAGES) {
          const r = visibility.get(id) ?? 0;
          if (r > topRatio) {
            topRatio = r;
            topId = id;
          }
        }
        if (topRatio > 0) {
          setActive((prev) => {
            if (prev !== topId && `#${topId}` !== window.location.hash) {
              history.replaceState(null, "", `#${topId}`);
            }
            return topId;
          });
        }
      },
      { rootMargin: "-20% 0px -40% 0px", threshold: [0, 0.1, 0.5, 1] }
    );
    for (const el of sections) observer.observe(el);

    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const activeStage = STAGES.find((s) => s.id === active) ?? STAGES[0];

  return (
    <>
      {/* Desktop: vertical ticker at right edge */}
      <nav
        aria-label="Stages of grief"
        className={`hidden md:flex fixed top-1/2 -translate-y-1/2 right-6 z-40 flex-col gap-5 transition-opacity duration-700 ${
          visible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {STAGES.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={isActive ? "true" : undefined}
              className="group flex items-center gap-3 justify-end"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.3em] uppercase transition-all duration-500 ${
                  isActive ? "text-rust opacity-100" : "opacity-0 group-hover:opacity-70 text-bone"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`font-mono text-[10px] tracking-[0.15em] tabular-nums transition-colors duration-500 ${
                  isActive ? "text-rust" : "text-bone/35 group-hover:text-bone/80"
                }`}
              >
                {s.num}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Mobile: tiny stamp bottom-left */}
      <div
        aria-hidden
        className={`md:hidden fixed bottom-4 left-4 z-40 transition-opacity duration-700 ${
          visible ? "opacity-90" : "opacity-0 pointer-events-none"
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.25em] text-rust uppercase">
          {activeStage.num}/ {activeStage.label}
        </span>
      </div>
    </>
  );
}
