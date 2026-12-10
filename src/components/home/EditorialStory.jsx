import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { COMPETITION_META } from "../../data/competitionData";
import Button from "../ui/Button";

gsap.registerPlugin(ScrollTrigger);

const EDITORIAL_CARDS = [
  {
    tag: "01 / Capacity",
    title: "150 Seats",
    detail: "Individual college students only",
    bg: "bg-[#111318] text-white",
    rot: "-6deg",
  },
  {
    tag: "02 / Jan 3",
    title: "50 MCQs",
    detail: "Python & Java fundamentals",
    bg: "bg-emerald-600 text-white",
    rot: "-2deg",
  },
  {
    tag: "03 / Jan 10",
    title: "Debugging",
    detail: "Round 1 qualifiers advance",
    bg: "bg-white text-slate-950 border border-slate-200",
    rot: "3deg",
  },
  {
    tag: "04 / Rewards",
    title: "₹1,000",
    detail: "2nd: ₹500 • 3rd: ₹250",
    bg: "bg-[#111318] text-emerald-400",
    rot: "7deg",
  },
];

export default function EditorialStory({ onNavigate, registrationStats }) {
  const storyRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray(".story-reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      }, storyRef);

      return () => ctx.revert();
    });

    // Desktop-only scroll-scrubbed 3D card fan (inspired by reference recording 2)
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".swiss-fan-card",
            {
              y: 50,
              opacity: 0,
              rotation: (i) => (i - 1.5) * 10,
            },
            {
              y: 0,
              opacity: 1,
              rotation: (i) => (i - 1.5) * 3,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".swiss-fan-stage",
                start: "top 80%",
                end: "bottom 60%",
                scrub: 0.6,
              },
            }
          );
        }, storyRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  const capacityLine = registrationStats
    ? registrationStats.registrationOpen
      ? `${registrationStats.seatsRemaining} of ${registrationStats.maxParticipants} seats available`
      : `Registration full (${registrationStats.registeredCount}/${registrationStats.maxParticipants})`
    : `Maximum ${COMPETITION_META.maxParticipants} participants`;

  const competitionFacts = [
    {
      index: "01",
      label: "Participation & Capacity",
      value: `Individual entry • Open to college students • ${capacityLine}`,
    },
    {
      index: "02",
      label: "Round 1 — January 3, 2027",
      value: "50 Multiple-Choice Questions in Python and Java",
    },
    {
      index: "03",
      label: "Round 2 — January 10, 2027",
      value:
        "Debugging challenge for Round 1 qualifiers (notified via Email & WhatsApp)",
    },
    {
      index: "04",
      label: "Top Prizes",
      value: "First: ₹1,000 • Second: ₹500 • Third: ₹250",
    },
  ];

  return (
    <div
      id="chapter-story"
      ref={storyRef}
      style={{
        backgroundColor: "var(--bg-paper)",
        color: "var(--text-dark)",
      }}
      className="border-b border-slate-200"
    >
      {/* CHAPTER 2: SWISS EDITORIAL SPREAD + FANNING CARDS */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-14 sm:space-y-20">
        {/* Split Oversized Headline (inspired by Premotio recording) */}
        <div className="story-reveal grid md:grid-cols-2 gap-6 items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-emerald-700 mb-3">
              Chapter 01 — The Beginning
            </p>
            <h2
              style={{ fontSize: "var(--fs-chapter)" }}
              className="font-display font-extrabold tracking-tight leading-[1.02] text-slate-950"
            >
              {COMPETITION_META.foundedText}
            </h2>
          </div>

          <div className="md:text-right">
            <p
              style={{ fontSize: "var(--fs-chapter)" }}
              className="font-editorial italic leading-[1.04] text-emerald-800"
            >
              {COMPETITION_META.storyTagline}
            </p>
          </div>
        </div>

        {/* Scroll-Scrubbed Fanned Editorial Cards (Stacks cleanly on mobile) */}
        <div className="swiss-fan-stage grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 py-4">
          {EDITORIAL_CARDS.map((card) => (
            <div
              key={card.tag}
              className={`swiss-fan-card gpu-layer rounded-2xl p-5 sm:p-6 shadow-lg flex flex-col justify-between min-h-[160px] sm:min-h-[200px] ${card.bg}`}
            >
              <span className="text-[10px] font-mono uppercase tracking-widest opacity-70">
                {card.tag}
              </span>
              <div className="space-y-1">
                <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                  {card.title}
                </p>
                <p className="text-xs opacity-80 leading-snug">{card.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="story-reveal text-lg sm:text-2xl text-slate-700 leading-relaxed max-w-3xl">
          {COMPETITION_META.subtitle}
        </p>
      </section>

      {/* CHAPTER 3: COMPETITION SPECIFICATION LEDGER */}
      <section className="border-t border-slate-900/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12">
          <div className="story-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-emerald-700">
                Chapter 02 — The First Edition
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-slate-950">
                {COMPETITION_META.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              {COMPETITION_META.eventContext}
            </p>
          </div>

          <div className="divide-y divide-slate-900/10 border-y border-slate-900/10">
            {competitionFacts.map((fact) => (
              <div
                key={fact.index}
                className="story-reveal py-6 sm:py-7 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="text-xs font-mono text-emerald-700 font-semibold">
                    {fact.index}
                  </span>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                    {fact.label}
                  </span>
                </div>
                <p className="sm:col-span-7 text-base sm:text-lg font-medium text-slate-900 leading-snug">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          <div className="story-reveal flex flex-wrap items-center gap-4 pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onNavigate("register")}
              className="min-h-[48px] px-7"
            >
              <span>Register for Round 1</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate("competition")}
              className="min-h-[48px] px-7"
            >
              <span>Competition Guidelines</span>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => onNavigate("leaderboard")}
              className="min-h-[48px]"
            >
              <span>Leaderboard</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
