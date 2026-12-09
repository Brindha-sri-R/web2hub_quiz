import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Layers,
  ShieldCheck,
  Trophy,
  UserCheck,
} from "lucide-react";
import {
  COMPETITION_META,
  FAQS,
  HOW_TO_PARTICIPATE,
  QUIZ_CATEGORIES,
  RECOGNITION_INFO,
  ROUNDS_INFO,
  WEB2HUB_URL,
} from "../data/competitionData";
import Button from "../components/ui/Button";
import { Card, StatusBadge } from "../components/ui/Card";

function getRemainingTime(targetISO) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function LandingPage({ onNavigate }) {
  const [countdown, setCountdown] = useState(() =>
    getRemainingTime(COMPETITION_META.targetDateISO)
  );
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getRemainingTime(COMPETITION_META.targetDateISO));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="bg-slate-50">
      {/* 1. HERO SECTION */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge status="Individual Only" />
              <a
                href={WEB2HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-700"
              >
                <span>Conducted by Web2Hub Technologies</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-slate-950 leading-[1.08]">
              Web2Hub Inter-College{" "}
              <span className="text-emerald-600">Quiz Challenge</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              A one-day individual online quiz session open to eligible college
              students. Attend Round 1 (Preliminary), gain marks to qualify for
              Round 2 (Final), and earn verified digital certificates.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onNavigate("register")}
              >
                <span>Register Now</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onNavigate("competition")}
              >
                <span>Explore Competition</span>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 max-w-lg">
              <div>
                <p className="font-display font-extrabold text-xl text-slate-900">
                  1-Day
                </p>
                <p className="text-xs text-slate-500">2-Round Session</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-xl text-slate-900">
                  Individual
                </p>
                <p className="text-xs text-slate-500">No Teams Allowed</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-xl text-emerald-600">
                  Marks
                </p>
                <p className="text-xs text-slate-500">&amp; Certificates</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Visual + Countdown Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 aspect-[16/10]">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                alt="College students preparing for Web2Hub Inter-College Quiz Challenge"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 2. COMPETITION COUNTDOWN SECTION */}
            <Card className="bg-slate-950 text-white border-slate-800" padding="p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <Clock className="w-3.5 h-3.5" />
                  Round 1 (Preliminary) Starts In
                </span>
                <span className="text-[11px] text-slate-400">Dec 20, 2026</span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 text-center">
                {[
                  { label: "Days", value: countdown.days },
                  { label: "Hours", value: countdown.hours },
                  { label: "Mins", value: countdown.minutes },
                  { label: "Secs", value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-slate-900 border border-slate-800 py-2.5 px-2"
                  >
                    <p className="font-display font-extrabold text-xl sm:text-2xl text-white">
                      {String(unit.value).padStart(2, "0")}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* 3. COMPETITION OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
            Competition Overview
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
            Built for Fair, Individual Inter-College Excellence
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Organized by Web2Hub Technologies, this challenge evaluates
            students across modern web engineering, UI/UX design, logical
            reasoning, and digital architecture in a structured online format.
          </p>
        </div>

        {/* 4. TWO-ROUND COMPETITION EXPLANATION */}
        <div className="grid md:grid-cols-2 gap-6">
          {ROUNDS_INFO.map((round, idx) => (
            <motion.div
              key={round.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <Card hover className="h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {round.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {round.duration} • {round.questionsCount}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-950">
                    {round.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {round.format}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                  <p>
                    <strong className="text-slate-900">Access:</strong>{" "}
                    {round.access}
                  </p>
                  <p>
                    <strong className="text-slate-900">Qualification:</strong>{" "}
                    {round.qualification}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. ELIGIBILITY SECTION */}
      <section className="bg-white border-y border-slate-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
              Eligibility Criteria
            </p>
            <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">
              Who Can Participate?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Open to students from any recognized college or university.
              Registration and competition are strictly individual.
            </p>
          </div>
          <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: GraduationCap,
                title: "Any Recognized College",
                desc: "UG & PG students across all departments and years of study.",
              },
              {
                icon: UserCheck,
                title: "Individual Participation Only",
                desc: "Solo entries only. Team registrations are not supported.",
              },
              {
                icon: Layers,
                title: "Round 1 Open Access",
                desc: "All registered & eligible students can attempt Preliminary Round 1.",
              },
              {
                icon: ShieldCheck,
                title: "Merit-Based Round 2",
                desc: "Only Round 1 qualifiers meeting admin-set criteria enter the Final.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2"
                >
                  <Icon className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-display font-bold text-sm text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. QUIZ CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
            Syllabus &amp; Domains
          </p>
          <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">
            Quiz Categories
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {QUIZ_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <Card hover className="h-full">
                <BookOpen className="w-5 h-5 text-emerald-600 mb-3" />
                <h3 className="font-display font-bold text-base text-slate-900">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {cat.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. MARKS, RANKINGS & CERTIFICATES */}
      <section className="bg-emerald-950 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                Marks &amp; Recognition
              </p>
              <h2 className="font-display font-extrabold text-3xl text-white tracking-tight">
                Scores, Rankings &amp; Certificates
              </h2>
            </div>
            <p className="text-sm text-emerald-200/80">
              One-day merit session — focused on marks, accuracy, and verified
              certificates.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {RECOGNITION_INFO.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  {idx === 1 ? (
                    <Trophy className="w-5 h-5" />
                  ) : (
                    <Award className="w-5 h-5" />
                  )}
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  {item.detail}
                </p>
                <p className="text-xs text-emerald-400 font-semibold">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. HOW TO PARTICIPATE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
            Step-by-Step Process
          </p>
          <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">
            How to Participate
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_TO_PARTICIPATE.map((item) => (
            <Card key={item.step}>
              <span className="font-display font-extrabold text-2xl text-emerald-600">
                {item.step}
              </span>
              <h3 className="font-display font-bold text-base text-slate-900 mt-3">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white border-t border-slate-200/80 py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
              FAQs
            </p>
            <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-display font-bold text-sm sm:text-base text-slate-900 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-display font-bold text-slate-900">
                  Ready to represent your college?
                </p>
                <p className="text-xs text-slate-600">
                  Individual registration takes under 2 minutes.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onNavigate("competition")}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule</span>
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => onNavigate("register")}
              >
                <span>Register Now</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
