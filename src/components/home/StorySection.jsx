import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Code2, Mail, Trophy, Users } from "lucide-react";
import { COMPETITION_META } from "../../data/competitionData";
import Button from "../ui/Button";

gsap.registerPlugin(ScrollTrigger);

export default function StorySection({ onNavigate, registrationStats }) {
  const storyRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".story-word",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: storyRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".story-bullet",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".story-bullets-list",
              start: "top 82%",
              once: true,
            },
          }
        );
      }, storyRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const capacityText = registrationStats
    ? `${registrationStats.seatsRemaining} of ${registrationStats.maxParticipants} seats available`
    : "150 participant limit";

  const bullets = [
    {
      icon: Users,
      title: "150-Participant Limit",
      detail: `${capacityText}. Strictly individual entry — no team registrations.`,
    },
    {
      icon: Code2,
      title: "Round 1 (Sunday, Jan 3, 2027)",
      detail: "50 MCQs covering Python and Java fundamentals & output tracing.",
    },
    {
      icon: Mail,
      title: "Round 2 (Sunday, Jan 10, 2027)",
      detail:
        "Debugging Challenge for qualified students — selected participants are informed via Email & WhatsApp.",
    },
    {
      icon: Trophy,
      title: "Final Stage & Top Prizes",
      detail:
        "Format configurable until confirmed. Top prizes: ₹1,000 (1st), ₹500 (2nd), ₹250 (3rd).",
    },
  ];

  return (
    <section
      id="story-chapter"
      ref={storyRef}
      style={{
        backgroundColor: "var(--bg-cream)",
        color: "var(--text-dark)",
      }}
      className="py-20 sm:py-28 border-b border-slate-200"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Editorial Narrative */}
        <div className="space-y-5 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            {COMPETITION_META.foundedText} • {COMPETITION_META.organizer}
          </p>

          <h2
            style={{ fontSize: "var(--fs-xxl)" }}
            className="font-editorial font-normal leading-[1.06] text-slate-950"
          >
            {["150", "students.", "Two", "core", "rounds.", "One", "arena."].map(
              (word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`story-word gpu-layer inline-block mr-2.5 sm:mr-3.5 ${
                    idx < 2 ? "italic text-emerald-700" : ""
                  }`}
                >
                  {word}
                </span>
              )
            )}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {COMPETITION_META.title} is Web2Hub’s inaugural coding challenge—built
            to test clarity of thought, Python and Java mastery, and real-world
            debugging skill.
          </p>
        </div>

        {/* Concise Factual Bullets */}
        <div className="story-bullets-list grid sm:grid-cols-2 gap-5">
          {bullets.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="story-bullet gpu-layer rounded-2xl bg-white border border-slate-200/90 p-6 space-y-2.5 shadow-xs"
              >
                <Icon className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-bold text-base text-slate-950">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Direct Action Row */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onNavigate("register")}
            className="min-h-[48px]"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => onNavigate("competition")}
            className="min-h-[48px]"
          >
            <span>Full Rules &amp; Schedule</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
