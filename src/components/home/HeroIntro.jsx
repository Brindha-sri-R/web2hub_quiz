import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";
import { COMPETITION_META } from "../../data/competitionData";
import BrandLogo from "../ui/BrandLogo";
import Button from "../ui/Button";

export default function HeroIntro({ onNavigate, registrationStats }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Respect prefers-reduced-motion: skip complex transforms/staggers
    mm.add("(prefers-reduced-motion: reduce)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".hero-seq",
          { opacity: 0 },
          { opacity: 1, duration: 0.4, stagger: 0.05 }
        );
      }, heroRef);
      return () => ctx.revert();
    });

    // Mobile (< 600px) — GPU-only transform/opacity, simplified background
    mm.add("(max-width: 599px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        tl.fromTo(".hero-brand", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 })
          .fromTo(".hero-word", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.07 }, "-=0.2")
          .fromTo(".hero-event", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2")
          .fromTo(".hero-cta", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, "-=0.15");
      }, heroRef);
      return () => ctx.revert();
    });

    // Desktop & Tablet (>= 600px) — Full choreographed editorial sequence
    mm.add("(min-width: 600px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(".hero-bg-layer", { opacity: 0 }, { opacity: 1, duration: 0.8 })
          .fromTo(
            ".hero-brand",
            { opacity: 0, y: 16, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.5 },
            "-=0.45"
          )
          .fromTo(
            ".hero-event",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.45 },
            "-=0.25"
          )
          .fromTo(
            ".hero-word",
            { opacity: 0, y: 36 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.09 },
            "-=0.25"
          )
          .fromTo(
            ".hero-meta",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.45 },
            "-=0.3"
          )
          .fromTo(
            ".hero-cta",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.4 },
            "-=0.2"
          );

        // Gentle GPU-only ambient drift on desktop geometric rings
        gsap.to(".hero-ambient-ring", {
          y: -12,
          rotation: 3,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const seatsText = registrationStats
    ? registrationStats.registrationOpen
      ? `${registrationStats.seatsRemaining} / ${registrationStats.maxParticipants} seats open`
      : `Full (${registrationStats.registeredCount}/${registrationStats.maxParticipants})`
    : `${COMPETITION_META.maxParticipants}-participant limit`;

  return (
    <section
      ref={heroRef}
      style={{ backgroundColor: "var(--bg-arena)", color: "var(--text-primary)" }}
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden border-b border-white/10"
    >
      {/* Subtle 2D Layered Tech Backdrop (Hidden heavy layers on <600px) */}
      <div
        className="hero-bg-layer pointer-events-none absolute inset-0 gpu-layer"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 25%, rgba(16, 185, 129, 0.14), transparent 46%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 56px 56px, 56px 56px",
        }}
      />

      {/* Desktop-only subtle geometric depth */}
      <div className="hero-ambient-ring gpu-layer pointer-events-none hidden md:block absolute -right-28 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-emerald-500/15">
        <div className="absolute inset-12 rounded-full border border-white/10" />
        <div className="absolute inset-24 rounded-full border border-emerald-400/20" />
      </div>

      {/* Main Content — Renders immediately for fast LCP */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 pt-12 sm:pt-20 pb-10 my-auto space-y-8 sm:space-y-10">
        {/* 1. Web2Hub Logo */}
        <div className="hero-brand hero-seq gpu-layer inline-block">
          <BrandLogo dark subtitle="Presents" />
        </div>

        {/* 2. Event Title + Founded Context */}
        <div className="hero-event hero-seq gpu-layer space-y-1.5">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-emerald-400">
            {COMPETITION_META.title} — {COMPETITION_META.eventContext}
          </p>
          <p className="text-xs text-slate-400 tracking-wide">
            {COMPETITION_META.foundedText} • {COMPETITION_META.storyTagline}
          </p>
        </div>

        {/* 3. Oversized Editorial Serif Headline */}
        <h1
          style={{ fontSize: "var(--fs-hero)" }}
          className="font-editorial font-normal tracking-tight leading-[0.94] text-white max-w-4xl"
        >
          {["THE", "NEXT", "LINE", "IS", "YOURS."].map((word, idx) => (
            <span
              key={word}
              className={`hero-word hero-seq gpu-layer inline-block mr-3 sm:mr-5 ${
                idx === 2 ? "italic text-emerald-400" : ""
              }`}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* 4. Concise Event Snapshot */}
        <p className="hero-meta hero-seq gpu-layer text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
          {seatsText} • Round 1 on Jan 3 (Python &amp; Java) • Round 2 on Jan
          10.
        </p>

        {/* 5. Touch-Friendly CTA (>= 44px height) */}
        <div className="hero-cta hero-seq gpu-layer flex flex-wrap items-center gap-4 pt-1">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onNavigate("register")}
            className="min-h-[48px] bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
          <a
            href="#story-chapter"
            className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-sm font-semibold text-slate-200 hover:bg-white/5 transition-colors"
          >
            <span>Read the Story</span>
          </a>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 pb-6 flex items-center justify-between text-xs text-slate-400">
        <a
          href="#story-chapter"
          className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors py-2"
        >
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-emerald-400" />
          <span className="uppercase tracking-[0.18em]">Scroll to explore</span>
        </a>
        <span className="hidden sm:inline text-slate-500">
          Individual Participation Only
        </span>
      </div>
    </section>
  );
}
