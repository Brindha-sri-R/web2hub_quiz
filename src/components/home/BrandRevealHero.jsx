import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";
import { COMPETITION_META } from "../../data/competitionData";
import Button from "../ui/Button";

export default function BrandRevealHero({ onNavigate }) {
  const rootRef = useRef(null);
  const letters = Array.from(COMPETITION_META.eventWordmark);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      const ctx = gsap.context(() => {
        gsap.set(".iris-dark-layer", { clipPath: "circle(150% at 50% 50%)" });
        gsap.fromTo(
          ".film-fallback",
          { opacity: 0 },
          { opacity: 1, duration: 0.35, stagger: 0.05 }
        );
      }, rootRef);
      return () => ctx.revert();
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const isMobile = window.innerWidth < 640;
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // Stage 1: Web2Hub logo mark appears on emerald stage, then dark iris expands
        tl.fromTo(
          ".reveal-logo-mark",
          { opacity: 0, scale: 0.72 },
          { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.6)" }
        )
          .fromTo(
            ".iris-dark-layer",
            { clipPath: "circle(0% at 50% 42%)" },
            {
              clipPath: "circle(150% at 50% 42%)",
              duration: isMobile ? 0.85 : 1.05,
              ease: "power3.inOut",
            },
            "-=0.1"
          )
          .fromTo(
            ".reveal-brand-label",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4 },
            "-=0.35"
          )
          // Stage 2: Letter-by-letter assembly into CODEQUEST
          .fromTo(
            ".reveal-letter",
            {
              opacity: 0,
              y: (idx) =>
                idx % 2 === 0 ? (isMobile ? 26 : 44) : isMobile ? -26 : -44,
              x: (idx) => (idx - (letters.length - 1) / 2) * (isMobile ? 4 : 8),
            },
            {
              opacity: 1,
              y: 0,
              x: 0,
              duration: isMobile ? 0.6 : 0.8,
              stagger: { each: isMobile ? 0.035 : 0.045, from: "center" },
            },
            "-=0.15"
          )
          // Stage 3: Hairline rule + 2027 edition reveal after wordmark forms
          .fromTo(
            ".reveal-rule",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.45, ease: "power2.inOut" },
            "-=0.2"
          )
          .fromTo(
            ".reveal-edition",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
            "-=0.2"
          )
          // Stage 4: Action & scroll cue
          .fromTo(
            ".reveal-cue",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 },
            "-=0.15"
          );
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [letters.length]);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-between bg-emerald-600 text-white border-b border-white/10 overflow-hidden"
    >
      {/* Expanding Dark Iris Layer (inspired by reference recording 1) */}
      <div
        className="iris-dark-layer pointer-events-none absolute inset-0"
        style={{ backgroundColor: "var(--bg-film)" }}
      />

      {/* Subtle architectural top index bar */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-8 pt-6 sm:pt-8 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-slate-500">
        <span>Edition 01</span>
        <span>Individual Format</span>
      </div>

      {/* Centerpiece Cinematic Reveal */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-8 my-auto py-10 flex flex-col items-center text-center">
        {/* Stage 1: Actual Web2Hub Logo Mark */}
        <div className="reveal-logo-mark film-fallback gpu-layer mb-4 p-3 rounded-2xl bg-white/[0.06] border border-white/15 shadow-2xl">
          <img
            src="./web2hub-logo.png"
            alt="Web2Hub Technologies Logo"
            className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-xl"
          />
        </div>

        <p className="reveal-brand-label film-fallback gpu-layer text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 mb-6 sm:mb-8">
          Web2Hub Technologies Presents
        </p>

        {/* Stage 2: Letter-by-Letter Assembling Wordmark */}
        <h1
          aria-label={COMPETITION_META.title}
          style={{ fontSize: "var(--fs-wordmark)" }}
          className="font-display font-extrabold tracking-[0.06em] sm:tracking-[0.1em] leading-none text-white select-none max-w-full overflow-hidden py-2"
        >
          <span className="inline-flex flex-wrap justify-center">
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="reveal-letter film-fallback gpu-layer inline-block"
              >
                {char}
              </span>
            ))}
          </span>
        </h1>

        {/* Stage 3: Hairline Rule + Edition Year + Context */}
        <div className="w-full max-w-xs sm:max-w-md my-6 sm:my-7">
          <div className="reveal-rule gpu-layer h-px w-full origin-center bg-gradient-to-r from-transparent via-emerald-500/80 to-transparent" />
        </div>

        <div className="space-y-2">
          <p className="reveal-edition film-fallback gpu-layer font-editorial italic text-3xl sm:text-4xl text-emerald-400 tracking-wide">
            {COMPETITION_META.eventEdition}
          </p>
          <p className="reveal-edition film-fallback gpu-layer text-xs sm:text-sm uppercase tracking-[0.2em] text-slate-400">
            {COMPETITION_META.eventContext}
          </p>
        </div>

        {/* Stage 4: Touch-Friendly Primary Action */}
        <div className="reveal-cue film-fallback gpu-layer mt-8 sm:mt-10">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onNavigate("register")}
            className="min-h-[48px] px-8 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Bottom Transition Cue */}
      <div className="reveal-cue film-fallback gpu-layer relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex items-center justify-center">
        <a
          href="#chapter-story"
          className="inline-flex flex-col items-center gap-2 py-2 text-[11px] uppercase tracking-[0.24em] text-slate-400 hover:text-emerald-400 transition-colors"
        >
          <span>Begin the Story</span>
          <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
        </a>
      </div>
    </section>
  );
}
