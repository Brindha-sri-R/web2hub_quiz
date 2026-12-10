import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Mail,
  MessageSquare,
  Terminal,
} from "lucide-react";
import {
  COMPETITION_META,
  FAQS,
  HERO_CODE_SNIPPETS,
  JOURNEY_STAGES,
  PRIZES_INFO,
  WEB2HUB_URL,
} from "../data/competitionData";
import Button from "../components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const EDITORIAL_IMAGE =
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85";

export default function LandingPage({ onNavigate, registrationStats }) {
  const pageRef = useRef(null);
  const journeyWrapRef = useRef(null);
  const journeyTrackRef = useRef(null);
  const [activeLang, setActiveLang] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Global scroll progress bar
        gsap.to(".scroll-progress-bar", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pageRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });

        // Scene 1: Hero Entrance
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(".hero-atmos", { opacity: 0 }, { opacity: 1, duration: 0.9 })
          .fromTo(
            ".hero-kicker",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5 },
            "-=0.5"
          )
          .fromTo(
            ".hero-line",
            { opacity: 0, y: 42 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
            "-=0.3"
          )
          .fromTo(
            ".hero-sub",
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.5 },
            "-=0.35"
          )
          .fromTo(
            ".hero-float-card",
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.65, stagger: 0.14 },
            "-=0.4"
          )
          .fromTo(
            ".hero-cta-row",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.45 },
            "-=0.3"
          );

        // Subtle continuous float on 3D-inspired rings & code cards
        gsap.to(".hero-ring-parallax", {
          y: -14,
          rotation: 4,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Scene 2: Clip-path image reveal & scroll-linked scale
        gsap.fromTo(
          ".scene2-image-mask",
          { clipPath: "inset(14% 0% 14% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".scene2-section",
              start: "top 78%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".scene2-image-scale",
          { scale: 1.14 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".scene2-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        // Animated 150 capacity counter
        const counterObj = { val: 0 };
        gsap.to(counterObj, {
          val: COMPETITION_META.maxParticipants,
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".capacity-numeral",
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            const el = document.querySelector(".capacity-numeral");
            if (el) el.textContent = Math.round(counterObj.val);
          },
        });

        // Staggered editorial reveals across scenes
        gsap.utils.toArray(".editorial-reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
              },
            }
          );
        });
      }, pageRef);

      return () => ctx.revert();
    });

    // Desktop-only pinned horizontal storytelling for Scene 4
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const wrap = journeyWrapRef.current;
        const track = journeyTrackRef.current;
        if (!wrap || !track) return;

        const ctx = gsap.context(() => {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - wrap.clientWidth);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top 12%",
              end: () => `+=${getDistance() + 260}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }, journeyWrapRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  const availabilityLabel = registrationStats
    ? registrationStats.registrationOpen
      ? `${registrationStats.seatsRemaining} of ${registrationStats.maxParticipants} seats currently available`
      : `Registration full (${registrationStats.registeredCount}/${registrationStats.maxParticipants} seats filled)`
    : "Live seat availability loads from the server";

  return (
    <main ref={pageRef} className="bg-[#070B0E] text-slate-100 overflow-x-clip">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-16 left-0 right-0 z-30 h-[2px] bg-white/5 pointer-events-none">
        <div className="scroll-progress-bar h-full w-full origin-left scale-x-0 bg-emerald-400" />
      </div>

      {/* SCENE 1: FULL-SCREEN EDITORIAL HERO */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center border-b border-white/10 overflow-hidden">
        {/* Atmospheric Lighting + Subtle Architectural Grid */}
        <div
          className="hero-atmos pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 78% 28%, rgba(16, 185, 129, 0.18), transparent 46%), radial-gradient(circle at 18% 82%, rgba(5, 150, 105, 0.12), transparent 42%), linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
          }}
        />

        {/* Abstract 3D-Inspired Layered Depth Rings */}
        <div className="hero-ring-parallax pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-emerald-500/15 hidden lg:block">
          <div className="absolute inset-12 rounded-full border border-white/10" />
          <div className="absolute inset-24 rounded-full border border-emerald-400/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="hero-kicker flex flex-wrap items-center gap-4 text-xs tracking-[0.18em] uppercase text-emerald-400 font-semibold">
              <span>{COMPETITION_META.title}</span>
              <span className="text-white/25">•</span>
              <span>{COMPETITION_META.eventDateDisplay}</span>
            </div>

            <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[78px] tracking-tight leading-[0.96] text-white">
              <span className="hero-line block">THE NEXT</span>
              <span className="hero-line block text-emerald-400">LINE IS</span>
              <span className="hero-line block">YOURS.</span>
            </h1>

            <div className="hero-sub space-y-3 max-w-xl">
              <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed">
                {COMPETITION_META.subtitle}
              </p>
              <p className="text-sm text-slate-400">
                Individual Participation Only • Python &amp; Java •{" "}
                {availabilityLabel}
              </p>
            </div>

            <div className="hero-cta-row flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onNavigate("register")}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8"
              >
                <span>Enter the Arena</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <a
                href="#scene-intro"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 text-sm font-semibold text-slate-200 hover:bg-white/5 transition-colors"
              >
                <span>Scroll to Explore</span>
              </a>
            </div>
          </div>

          {/* Floating Code Fragments + Masked Depth */}
          <div className="lg:col-span-5 space-y-5">
            {HERO_CODE_SNIPPETS.map((item, idx) => (
              <div
                key={item.lang}
                className={`hero-float-card rounded-2xl bg-[#0D1318]/90 border border-white/10 backdrop-blur-md shadow-2xl overflow-hidden ${
                  idx === 1 ? "lg:ml-10 border-emerald-500/25" : ""
                }`}
              >
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.02]">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    {item.file}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400">
                    {item.lang}
                  </span>
                </div>
                <pre className="p-5 text-xs sm:text-sm font-mono text-slate-200 leading-relaxed overflow-x-auto">
                  <code>{item.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 2: COMPETITION INTRODUCTION & 150-PARTICIPANT LIMIT */}
      <section
        id="scene-intro"
        className="scene2-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-8 editorial-reveal">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              01 / The Premise
            </p>
            <div>
              <span className="capacity-numeral font-display font-extrabold text-7xl sm:text-8xl tracking-tight text-white block leading-none">
                150
              </span>
              <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400 mt-3 block">
                Individual Seats Maximum
              </span>
            </div>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Organized by{" "}
              <a
                href={WEB2HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline decoration-emerald-500/60 underline-offset-4 hover:text-emerald-400 inline-flex items-center gap-1"
              >
                Web2Hub Technologies
                <ArrowUpRight className="w-4 h-4" />
              </a>
              , this challenge strips away team noise. Every participant competes
              individually—from the initial 50-question screening through live
              debugging and the final stage.
            </p>
            <div className="pt-4 border-t border-white/10 text-sm text-slate-400">
              <strong className="text-white">Live Status:</strong>{" "}
              {availabilityLabel}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="scene2-image-mask rounded-3xl overflow-hidden border border-white/10 aspect-[16/10] bg-[#0D1318]">
              <img
                src={EDITORIAL_IMAGE}
                alt="Editorial code workspace representing Web2Hub Coding Challenge"
                className="scene2-image-scale w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 3: PYTHON & JAVA MCQ CHALLENGE */}
      <section className="border-y border-white/10 bg-[#0A1014] py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="editorial-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                02 / Round 1 Discipline
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                50 MCQs. Python &amp; Java.
              </h2>
              <p className="text-slate-400 leading-relaxed">
                On Sunday, 3 January 2027, all eligible registrants enter Round
                1—fifty carefully structured multiple-choice questions testing
                syntax precision, output tracing, and logical clarity.
              </p>
            </div>

            {/* Interactive Language Switcher */}
            <div className="inline-flex rounded-xl bg-white/5 p-1 border border-white/10 self-start">
              {HERO_CODE_SNIPPETS.map((item, idx) => (
                <button
                  key={item.lang}
                  type="button"
                  onClick={() => setActiveLang(idx)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    activeLang === idx
                      ? "bg-emerald-500 text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.lang}
                </button>
              ))}
            </div>
          </div>

          <div className="editorial-reveal rounded-3xl bg-[#070B0E] border border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Code2 className="w-4 h-4" />
                <span>{HERO_CODE_SNIPPETS[activeLang].lang} Track Focus</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white">
                {activeLang === 0
                  ? "Pythonic Logic & Data Flow"
                  : "Java Types, OOP & Execution"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {activeLang === 0
                  ? "Expect questions covering comprehensions, mutability, recursion, scope rules, and dry-run output prediction."
                  : "Expect questions covering JVM behavior, inheritance, collections, exception handling, and object references."}
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#0D1318] border border-white/10 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-white/10 text-xs font-mono text-slate-400">
                {HERO_CODE_SNIPPETS[activeLang].file}
              </div>
              <pre className="p-6 text-sm font-mono text-emerald-300 leading-relaxed overflow-x-auto">
                <code>{HERO_CODE_SNIPPETS[activeLang].code}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 4: COMPETITION JOURNEY (Pinned Horizontal on Desktop, Vertical on Mobile) */}
      <section ref={journeyWrapRef} className="py-24 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                03 / The Progression
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                Competition Journey
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-4 py-2 rounded-full">
              <Mail className="w-3.5 h-3.5" />
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Qualifiers informed via Email &amp; WhatsApp</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={journeyTrackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-6"
          >
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="lg:w-[420px] shrink-0 rounded-3xl bg-[#0D1318] border border-white/10 p-8 flex flex-col justify-between min-h-[280px]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-extrabold text-3xl text-emerald-400">
                      {stage.step}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {stage.timing}
                    </span>
                  </div>
                  <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
                    {stage.phase}
                  </p>
                  <h3 className="font-display font-bold text-2xl text-white">
                    {stage.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed pt-6 border-t border-white/10 mt-6">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 5: PRIZE SHOWCASE (Monumental Typographic List) */}
      <section className="border-y border-white/10 bg-[#0A1014] py-24 sm:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-reveal mb-14 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              04 / Recognition &amp; Rewards
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Prize Showcase
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {PRIZES_INFO.map((prize, idx) => (
              <div
                key={prize.rank}
                className="editorial-reveal py-8 sm:py-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <span className="text-xs font-mono text-emerald-400">
                    0{idx + 1} / {prize.rank}
                  </span>
                  <p className="text-sm text-slate-400">{prize.note}</p>
                </div>
                <span className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  {prize.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 6: REGISTRATION INVITATION & FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-24 sm:py-32 space-y-20">
        <div className="space-y-6">
          <div className="editorial-reveal space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              05 / Clarifications
            </p>
            <h2 className="font-display font-extrabold text-3xl text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-2">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 py-4 text-left font-display font-bold text-base text-white cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm text-slate-300 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing Editorial Invitation */}
        <div className="editorial-reveal text-center space-y-6 py-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
            Sunday, 3 January 2027 • {availabilityLabel}
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight text-white">
            THE NEXT LINE IS YOURS.
          </h2>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onNavigate("register")}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8"
            >
              <span>Register Now</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate("competition")}
              className="bg-white/5 hover:bg-white/10 text-white border-white/15"
            >
              <span>Read Full Rules</span>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
