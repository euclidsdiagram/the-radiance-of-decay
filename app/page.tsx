import CarbonTick from "./components/CarbonTick";
import Clock from "./components/Clock";
import DenialCouplet from "./components/DenialCouplet";
import HorrorSlider from "./components/HorrorSlider";
import Parallax from "./components/Parallax";
import Reveal from "./components/Reveal";
import Sources from "./components/Sources";
import Stage04 from "./components/Stage04";
import ViewerStamp from "./components/ViewerStamp";

const BUILD_STAMP = "BUILD 2026-04-22T18:24Z";

const IMG = {
  glacier:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAy-hR1DUAcpqhID5VxFX2bxsQ68RBxnDKlo0q0AMdkoStJx-Ry1db2T-LRyjN-r4bY2TEbJYOl0dH8tDYqDHzcmoYDIrY7Kx6oZajCMVAJGMiBWPzlv9GSroJsE60qzc9OjwGWSo-Ea9A_z28FFZURCPrLACtsPaaneK7NP1gtLQRQrOmcG5ywKy4496WVPrglYhGhoxjXOpCzjR7QcHLsUGljbMpSspaGjsABNbyFa0QDEY2NFvyl2HaarU_qwbrTRLzm1rtLa48",
  cracked:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA0YTRibgj2tsCVlqWzVUQqUlpmZmR9SIXJigiuG9-RPtcDeNwvfFrPL_QrKZBS-IKXHinknQX_EcRhuOMI_D4X7RANN6sHho2dq8iwkec9ZI73Fdv-leW9BRSZo7wI003TZOhehFl0wVz1QPIyotAnqHxraDhVicFe1fae7R9Nxw0Yi892DNpJrPm2rjlXaVFnvF5DW6gCWZz_BNntwz_k-AWHn8LPOZK6JFMADmimHbswQhBIUvoXHz2DHJDPlvj0662qnufgUBo",
  coral:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCv3bsxA7DmLyq00H26EMapFVOsVLliB3o0-TwFXtb3FNPq_4NuPqKJZhMs0XTVpVrQfTx8bVdcvJdK-wy-sp2VS2ENdfxrBdqpr3GnDGi5plTNxj-wv5dldXZvq5vFOUtdlBVDhpAA22AZq5bij6q1iQ2TyEoCwDZOlgEPccxoBEqcCJo6Eix-AASWX0ahjkV4rXAAopPLiIEnt3XC5x59xrL73uFlTjO9e6Mattk7lewlokz6FF3kDs6xhK3CyziK7xOuId9awLU",
  refugee:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDIevBSCL5Y68-ZHWwuOvgtXkDhlJeR4BFVrpj51tZerretNC41hLCsENQi04ks7aaNi7BBrNs-a1_ZKKviqRRrwEQaZqHucmuN2NEl58mQGINazR62rSrmhfQns5jzToBgo7D_dOyARpSjBfYdaFPsInWh-yUeg_QHgaXBx0pchGrjr8TUNDGcKe4VOJ-5i2_WPp7zUQcxtRHGD73m5dTircj0EOVXU_lf9-udrGltvegqgGnMZGU3_4Fuksj-1VQl4c7iW66UBfk",
  leaf:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDBGXWjcRpWNAG36yd8aptOI00aCFNiXsmL6pN-dkmEtWlt9Nc4IWJHjDDnBZ2fAn2UQMRADk4N6JtVB9SzZr-CgISzFkEBtjFcIaaCd1eenjRQS7BBHmj-c0MFORKLyyzOlQjdtvkr-SM0ztCcff0Rp5RO86-6RDreMz2DT8JJ57M1A95EgsQ0NOZbdFIJHvfiOwWYQbeYDHCj-JBCWATO3lwTs5r0LhLh4sl_2pd4YYKWL3W2xfaIzLWUvaQ9wNCMK6cvdd_IkHw",
};

const MISSING: { name: string; year: string; cause: string }[] = [
  { name: "THYLACINE", year: "1936", cause: "STATE BOUNTY" },
  { name: "BAIJI DOLPHIN", year: "2002", cause: "RIVER EXPUNGED" },
  { name: "GOLDEN TOAD", year: "1989", cause: "CLIMATE RECLAMATION" },
  { name: "WESTERN BLACK RHINO", year: "2006", cause: "PROFIT MARGIN" },
  { name: "PYRENEAN IBEX", year: "2000", cause: "GENETIC VOID" },
  { name: "PASSENGER PIGEON", year: "1914", cause: "INDUSTRIAL HUNT" },
  { name: "STELLER'S SEA COW", year: "1768", cause: "EXPEDITION APPETITE" },
  { name: "IVORY-BILLED WOODPECKER", year: "2021", cause: "LOGGING / SILENCE" },
];

export default function Page() {
  return (
    <>
      <div className="film-grain" aria-hidden />

      <main>
        {/* =========================================================
             STAGE 01 — DENIAL
           ========================================================= */}
        <section id="stage-01" className="relative">
          <div className="relative h-screen min-h-[720px] flex items-center justify-center overflow-hidden">
            <Parallax speed={0.15} className="absolute inset-0 z-0">
              <div className="absolute inset-0 grayscale contrast-125 brightness-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Glacier calving into Arctic water. The sound is on every field recording filed since 1979."
                  src={IMG.glacier}
                  className="w-full h-[120%] object-cover"
                />
              </div>
            </Parallax>

            {/* Masthead — replaces the fixed SaaS app bar; scrolls away with the hero */}
            <div className="absolute top-6 left-6 md:top-10 md:left-10 z-30">
              <p className="font-mono text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-rust">
                THE RADIANCE OF DECAY
              </p>
              <p className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-bone/40 mt-1 tabular-nums">
                PLANETARY DECAY LOG · {BUILD_STAMP}
              </p>
            </div>
            <div className="absolute top-6 right-6 md:top-10 md:right-10 z-30">
              <Clock />
            </div>

            <div className="relative z-20 text-center px-4 w-full">
              <Reveal delay={0}>
                <p className="font-mono text-[11px] tracking-[0.35em] text-cyan mb-8 uppercase">
                  [ SYSTEM LOG · STAGE 01 / DENIAL ]
                </p>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="font-display display-trim text-[13vw] md:text-[9.5vw] leading-[0.92] uppercase text-bone">
                  THE END OF
                  <br />
                  <span className="text-outline-bone italic">THE LINE</span>
                </h1>
              </Reveal>
              <Reveal delay={360}>
                <p className="serif mt-12 text-2xl md:text-[2.4vw] leading-[1.15] text-bone/90 max-w-3xl mx-auto italic">
                  <DenialCouplet />
                </p>
              </Reveal>
            </div>
          </div>

          {/* minimal below-the-fold — editorial, not bento */}
          <div className="grid grid-cols-12 gap-6 px-6 md:px-10 py-28 bg-ink">
            <Reveal className="col-span-12 md:col-span-8 min-h-[480px] relative overflow-hidden group border-2 border-border mourn-hover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="A dry riverbed from orbit. It was a river once; then it was a headline; now it is a shape."
                src={IMG.cracked}
                className="absolute inset-0 w-full h-full object-cover opacity-55 grayscale group-hover:opacity-100 transition-opacity duration-1000"
              />
              <div className="absolute inset-0 p-10 md:p-14 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/40 to-transparent">
                <span className="font-mono text-[10px] tracking-[0.3em] text-cyan mb-3 uppercase">
                  Svalbard · 78.2232° N
                </span>
                <h3 className="font-display display-trim text-3xl md:text-5xl mb-5 uppercase leading-[1]">
                  Vanishing horizons
                </h3>
                <p className="font-mono text-sm max-w-md text-bone/70 leading-relaxed">
                  The last summer with Arctic sea-ice cover above 5M km² was
                  2004. Every year since, the graph has bent the same way.
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={120}
              className="col-span-12 md:col-span-4 flex flex-col justify-between p-10 md:p-12"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] text-rust uppercase mb-8">
                  One line suffices as the dashboard.
                </p>
                <p className="serif text-4xl md:text-5xl leading-[1.1] text-bone italic">
                  Albedo&nbsp;
                  <span className="text-rust not-italic font-mono font-bold tabular-nums">
                    −42%
                  </span>
                  .
                  <br />
                  That is the record.
                </p>
              </div>
              <div className="mt-12 font-mono text-xs text-bone/50 uppercase tracking-wider">
                The rest was press releases.
              </div>
            </Reveal>

            <Reveal
              delay={200}
              className="col-span-12 border-t-2 border-border pt-14 md:pt-20 mt-6"
            >
              <figure className="max-w-4xl">
                <blockquote className="serif text-3xl md:text-5xl leading-[1.15] text-bone italic">
                  &ldquo;Arctic ice is actually rebounding.&rdquo;
                </blockquote>
                <figcaption className="mt-8 font-mono text-[11px] tracking-[0.3em] text-bone/55 uppercase">
                  — Headline, <span className="text-rust">Daily Mail</span>,
                  September 2013.{" "}
                  <span className="text-bone/30">Since retracted.</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* =========================================================
             STAGE 02 — ANGER
           ========================================================= */}
        <section
          id="stage-02"
          className="relative px-6 md:px-10 py-28 border-t-2 border-border"
        >
          <Reveal className="mb-16 md:mb-20 max-w-5xl">
            <h2 className="font-display display-trim text-[14vw] md:text-[9vw] uppercase leading-[0.92]">
              FORTY-SIX YEARS
              <br />
              <span className="text-outline italic">OF KNOWING</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* real-time counter — now actually live */}
            <Reveal className="md:col-span-8 border-2 border-border p-8 md:p-12 bg-ink flex flex-col justify-between mourn-hover min-h-[420px]">
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] tracking-[0.3em] text-cyan">
                  ATMOSPHERIC POISON · LIVE
                </span>
                <span
                  className="material-symbols-outlined text-rust"
                  aria-hidden
                >
                  warning
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-mono text-bone/80 uppercase mb-4 text-sm tracking-wider">
                  Tons of carbon emitted today
                </h3>
                <p className="font-display display-trim text-[56px] md:text-[104px] leading-none text-rust font-black tabular-nums">
                  <CarbonTick />
                </p>
                <p className="font-mono text-[10px] text-bone/40 uppercase tracking-[0.25em] mt-4">
                  Projection filed 2009. Exceeded by 2015.
                </p>
              </div>
              <div className="mt-10 flex gap-4 items-center">
                <div className="bg-border h-px flex-grow overflow-hidden">
                  <div className="bg-rust h-full w-3/4" />
                </div>
                <span className="font-mono text-[10px] text-rust whitespace-nowrap tracking-widest">
                  STILL CLIMBING
                </span>
              </div>
            </Reveal>

            {/* coral */}
            <Reveal
              delay={80}
              className="md:col-span-4 border-2 border-border relative group overflow-hidden h-[420px] md:h-auto mourn-hover"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Bleached coral at macro scale. White is not the color of life at this depth."
                src={IMG.coral}
                className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:scale-[1.04] transition-transform duration-[1400ms] ease-out"
              />
              <div className="absolute inset-0 bg-cyan/10 mix-blend-overlay" />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-ink to-transparent">
                <p className="font-mono text-[10px] text-cyan tracking-[0.3em]">
                  GREAT BARRIER · 50% DEAD SINCE 1995
                </p>
                <h4 className="font-display display-trim text-base uppercase mt-2">
                  The calcium archive
                </h4>
              </div>
            </Reveal>

            {/* refugee */}
            <Reveal
              delay={120}
              className="md:col-span-4 border-2 border-border relative group overflow-hidden h-[420px] mourn-hover"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="A flooded camp, aerial. Shelter is a word with a very short half-life."
                src={IMG.refugee}
                className="w-full h-full object-cover contrast-150 brightness-50 group-hover:scale-[1.04] transition-transform duration-[1400ms] ease-out"
              />
              <div className="absolute inset-0 bg-rust/10 mix-blend-multiply" />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-ink/85 backdrop-blur-sm border-t-2 border-border">
                <p className="font-mono text-[10px] text-rust tracking-[0.3em]">
                  32.6M DISPLACED · EXCEEDS CANADA&rsquo;S POPULATION
                </p>
                <h4 className="font-display display-trim text-base uppercase mt-2">
                  Refugee sector 7
                </h4>
              </div>
            </Reveal>

            {/* PROMOTED INDICTMENT — full-width, serif, large */}
            <Reveal
              delay={160}
              className="md:col-span-8 border-2 border-border bg-ink p-10 md:p-14 flex flex-col justify-center min-h-[420px]"
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-rust uppercase mb-8">
                Indictment · open
              </p>
              <p className="serif text-3xl md:text-5xl leading-[1.15] text-bone italic">
                They knew in{" "}
                <span className="text-rust not-italic font-mono font-bold">
                  1977
                </span>
                . The lie held for forty-six years.
              </p>
              <p className="serif mt-6 text-xl md:text-2xl leading-[1.25] text-bone/70 italic">
                This is not an accident. It is an extraction.
              </p>
            </Reveal>
          </div>
        </section>

        {/* =========================================================
             STAGE 03 — BARGAINING
           ========================================================= */}
        <section id="stage-03" className="relative border-t-2 border-border">
          <div className="px-6 md:px-10 py-28 max-w-[1600px]">
            <Reveal>
              <h2 className="font-display display-trim text-[13vw] md:text-[8.5vw] uppercase leading-[0.9]">
                <span className="text-outline-cyan italic">Every pledge</span>
                <br />
                <span className="serif italic lowercase text-bone/90 tracking-normal">
                  is a deferral.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={200} className="mt-12 max-w-2xl">
              <p className="font-mono text-sm md:text-base text-bone/80 leading-relaxed">
                Net-zero by 2050. Carbon offsets. Sustainable aviation fuel.
                Every target is a press release.{" "}
                <span className="text-rust font-bold">89%</span> of corporate
                climate commitments fail the 1.5°C threshold they claim to
                honor.
              </p>
            </Reveal>
          </div>

          <HorrorSlider />

          <Reveal
            delay={120}
            className="px-6 md:px-10 py-28 max-w-3xl border-t-2 border-border"
          >
            <p className="serif text-3xl md:text-4xl leading-[1.2] text-bone italic">
              The slider is a toy. The atmosphere is not.
            </p>
          </Reveal>
        </section>

        {/* =========================================================
             STAGE 04 — DEPRESSION (pinned / sticky)
           ========================================================= */}
        <Stage04 />

        {/* =========================================================
             STAGE 05 — ACCEPTANCE
           ========================================================= */}
        <section id="stage-05" className="relative border-t-2 border-border">
          {/* hero */}
          <div className="grid grid-cols-12 gap-6 px-6 md:px-10 py-28">
            <Reveal className="col-span-12 md:col-span-8 border-2 border-border p-10 md:p-14 flex flex-col gap-8 relative overflow-hidden mourn-hover">
              <p className="font-mono text-[10px] tracking-[0.3em] text-cyan uppercase">
                Stage 05 · Acceptance
              </p>
              <h1 className="font-display display-trim text-[13vw] md:text-[8vw] uppercase leading-[0.92]">
                THE <span className="text-outline-bone italic">SILENT</span> EROSION
              </h1>
              <p className="serif text-2xl md:text-[2.1vw] italic text-bone/85 leading-[1.2] max-w-2xl">
                Acceptance is not surrender. Acceptance is the decision to stop
                pretending.
              </p>
              <p className="font-mono text-sm md:text-base text-bone/70 leading-relaxed max-w-xl">
                Every 0.1°C of warming avoided is a city that does not burn, a
                reef that does not bleach, a coastline that remains.
              </p>
              <a
                href="https://www.climatefiles.com/exxonmobil/1977-exxon-memo-about-doe-environmental-advisory-committee-subgroup-studying-co2-effects/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-bone underline decoration-rust underline-offset-8 hover:text-rust transition-colors duration-700 w-fit uppercase tracking-[0.25em]"
              >
                Read the 1977 Exxon memo →
              </a>
            </Reveal>

            <Reveal
              delay={100}
              className="col-span-12 md:col-span-4 border-2 border-border grayscale hover:grayscale-0 transition-all duration-1000 relative group overflow-hidden min-h-[320px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="A desiccated leaf. What survives is skeleton, not tissue."
                src={IMG.leaf}
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 absolute inset-0 transition-opacity duration-1000"
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-ink border-t-2 border-border z-10">
                <span className="font-mono text-[10px] tracking-[0.3em] text-rust">
                  SAMPLE_09 · CALCIFICATION
                </span>
              </div>
            </Reveal>
          </div>

          {/* promoted missing-species row — content, not wallpaper */}
          <div className="w-full border-t-2 border-border py-16 md:py-20 bg-ink overflow-hidden">
            <div className="px-6 md:px-10 mb-10">
              <p className="font-mono text-[10px] tracking-[0.3em] text-rust uppercase">
                Missing · the ones not kept
              </p>
            </div>
            <div className="relative">
              <div className="marquee gap-6 px-6 md:px-10">
                {[...MISSING, ...MISSING, ...MISSING].map((s, i) => (
                  <figure
                    key={`${s.name}-${i}`}
                    className="flex-shrink-0 w-56 h-72 border border-border p-4 flex flex-col gap-3 bg-[#0a0a0a] weep"
                    style={{ animationDelay: `${(i % MISSING.length) * 1.1}s` }}
                  >
                    <div className="w-full h-36 bg-surface-low flex items-center justify-center overflow-hidden">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="square"
                        className="w-12 h-12 text-rust"
                        aria-hidden
                      >
                        <path d="M2 12s3.5-7 10-7c2.2 0 4.1.8 5.6 1.8" />
                        <path d="M22 12s-3.5 7-10 7c-2.2 0-4.1-.8-5.6-1.8" />
                        <circle cx="12" cy="12" r="3" />
                        <line x1="3" y1="3" x2="21" y2="21" />
                      </svg>
                    </div>
                    <figcaption className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] uppercase text-rust tracking-[0.25em]">
                        Missing · {s.name}
                      </span>
                      <span className="font-mono text-[9px] uppercase text-bone/75 leading-relaxed">
                        Last sighted {s.year}. {s.cause}.
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {/* closing monument */}
          <div
            id="divest"
            className="relative w-full py-32 md:py-40 px-6 md:px-10 border-t-2 border-border flex flex-col items-center justify-center gap-16 bg-ink"
          >
            <Reveal className="relative">
              <div className="absolute inset-0 bg-rust blur-2xl breathe pointer-events-none" />
              <h2 className="relative font-display display-trim text-[14vw] md:text-[10vw] uppercase leading-[0.9] tracking-[0.04em] text-center text-outline">
                YOUR SILENCE
                <br />
                IS VOLUME
              </h2>
            </Reveal>

            <Reveal delay={220}>
              <a
                href="https://gofossilfree.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm md:text-base text-bone underline decoration-rust decoration-2 underline-offset-[10px] hover:underline-offset-[14px] hover:text-rust transition-all duration-700 uppercase tracking-[0.3em]"
              >
                begin divestment
              </a>
            </Reveal>

            <Reveal delay={440}>
              <p className="serif text-2xl md:text-4xl italic text-bone max-w-3xl text-center leading-[1.2]">
                What is gone is not retrievable.
                <br />
                What remains is not yet gone.
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="w-full py-12 px-6 md:px-10 flex flex-col gap-10 bg-ink border-t-2 border-border">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-rust font-black font-display display-trim text-xl md:text-2xl tracking-tighter">
              THE RADIANCE OF DECAY
            </span>
            <span className="font-mono text-xs text-rust/80 tracking-[0.25em] tabular-nums">
              PLANETARY DECAY LOG · {BUILD_STAMP}
            </span>
            <p className="font-mono text-xs text-ash max-w-sm mt-2 leading-relaxed">
              A clinical observation of planetary entropy.
            </p>
          </div>
          <nav className="flex flex-wrap gap-6 md:gap-8">
            <a
              href="#stage-01"
              className="font-mono text-xs uppercase text-cyan opacity-70 hover:text-rust transition-colors duration-500 tracking-[0.2em]"
            >
              Return to Denial
            </a>
            <a
              href="https://gofossilfree.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase underline decoration-rust text-rust tracking-[0.2em]"
            >
              Begin Divestment
            </a>
          </nav>
        </div>

        <Sources />

        <div className="w-full border-t border-border pt-6 flex flex-col md:flex-row justify-between gap-2 font-mono text-[10px] text-bone/40 tracking-[0.25em] uppercase">
          <ViewerStamp />
          <span>No rights reserved · the record is public.</span>
        </div>
      </footer>
    </>
  );
}
