"use client";

import { useState } from "react";

type Source = { n: number; text: string; href: string };

const SOURCES: Source[] = [
  {
    n: 1,
    text: "1977 Exxon internal memo on CO₂ environmental effects — archived primary source.",
    href: "https://www.climatefiles.com/exxonmobil/1977-exxon-memo-about-doe-environmental-advisory-committee-subgroup-studying-co2-effects/",
  },
  {
    n: 2,
    text: "Internal Displacement Monitoring Centre — Global Report on Internal Displacement (GRID).",
    href: "https://www.internal-displacement.org",
  },
  {
    n: 3,
    text: "NSIDC Sea Ice Index — Arctic monthly sea ice extent archive.",
    href: "https://nsidc.org/arcticseaicenews",
  },
  {
    n: 4,
    text: "Australian Institute of Marine Science — Great Barrier Reef long-term monitoring program.",
    href: "https://www.aims.gov.au",
  },
  {
    n: 5,
    text: "Global Carbon Project — annual carbon budget and emissions dataset.",
    href: "https://www.globalcarbonproject.org",
  },
  {
    n: 6,
    text: "Net Zero Tracker — review of corporate and national climate pledges.",
    href: "https://zerotracker.net",
  },
  {
    n: 7,
    text: "WWF Living Planet Index — global vertebrate population abundance trend.",
    href: "https://livingplanetindex.org",
  },
];

export default function Sources() {
  const [open, setOpen] = useState(false);

  return (
    <details
      open={open}
      onToggle={(e) =>
        setOpen((e.currentTarget as HTMLDetailsElement).open)
      }
      className="w-full border-t border-border pt-6"
    >
      <summary className="cursor-pointer list-none font-mono text-[10px] tracking-[0.3em] uppercase text-bone/55 hover:text-rust transition-colors duration-500 select-none inline-block">
        [{open ? "close sources" : "sources"}]
      </summary>
      <ol className="mt-6 flex flex-col gap-3 font-mono text-[11px] text-bone/60 leading-relaxed">
        {SOURCES.map((s) => (
          <li key={s.n} className="flex gap-4">
            <span className="text-rust tabular-nums w-8 flex-shrink-0">
              [{String(s.n).padStart(2, "0")}]
            </span>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-rust/50 decoration-1 underline-offset-4 hover:text-rust transition-colors duration-500"
            >
              {s.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
