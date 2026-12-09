import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Flame,
  Sparkles,
  Timer,
  Trophy,
  User,
  XCircle,
} from "lucide-react";
import {
  HERO_PREVIEW_QUESTION,
  QUIZ_TRACKS,
  WEB2HUB_URL,
} from "../data/quizData";

const TRACK_PHOTOS = {
  "all-round":
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  "web-engineering":
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  "ui-ux-design":
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
  "seo-ecommerce":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
};

const HERO_PHOTO =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85";

const STUDIO_PHOTO =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80";

export default function LandingView({
  playerName,
  setPlayerName,
  timerEnabled,
  setTimerEnabled,
  leaderboard,
  onStartTrack,
}) {
  const [heroSelected, setHeroSelected] = useState(null);

  return (
    <main className="pb-28 space-y-24 sm:space-y-32">
      {/* HERO SECTION — Airy, photo-led, floating quiz pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[32px] sm:rounded-[44px] bg-gradient-to-br from-[#34C16E] via-[#28B463] to-[#1D9A52] text-slate-950 shadow-2xl shadow-emerald-950/10"
        >
          {/* Soft ambient glow */}
          <div className="pointer-events-none absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-white/15 blur-3xl" />

          <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy — Minimal & Punchy */}
            <div className="lg:col-span-6 space-y-8">
              <a
                href={WEB2HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-950/10 hover:bg-slate-950/15 backdrop-blur-sm transition-colors text-xs sm:text-sm font-semibold text-slate-950"
              >
                <span className="w-5 h-5 rounded-full bg-slate-950 text-white flex items-center justify-center text-[10px] font-bold">
                  W2
                </span>
                <span>Conducted by Web2Hub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="space-y-4">
                <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[72px] tracking-tight leading-[0.98] text-slate-950">
                  Quizs
                </h1>
                <p className="text-lg sm:text-xl text-slate-950/85 max-w-md leading-relaxed font-medium">
                  Interactive tech, UI/UX &amp; web challenges organized by{" "}
                  <a
                    href={WEB2HUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-slate-950/40 underline-offset-4 font-bold hover:decoration-slate-950"
                  >
                    Web2Hub
                  </a>
                  .
                </p>
              </div>

              {/* Clean single-line highlight */}
              <div className="flex items-center gap-6 text-sm font-semibold text-slate-950/85">
                <span>4 Curated Tracks</span>
                <span className="text-slate-950/25">•</span>
                <span>★ 5.0 Smooth UX</span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onStartTrack(QUIZ_TRACKS[0])}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-slate-950 text-white font-semibold text-sm sm:text-base hover:bg-slate-800 transition-all shadow-xl shadow-slate-950/20 cursor-pointer active:scale-[0.98]"
                >
                  <span>Start Quiz</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#tracks"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border-2 border-slate-950/25 bg-white/15 hover:bg-white/25 text-slate-950 font-semibold text-sm sm:text-base transition-all"
                >
                  View Tracks
                </a>
              </div>
            </div>

            {/* Right Visual — Portrait Photo + Floating Interactive Quiz Pills */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
                {/* Main Photo Frame */}
                <div className="relative h-[380px] sm:h-[430px] w-[82%] ml-auto rounded-[32px] overflow-hidden shadow-2xl shadow-emerald-950/25 border-4 border-white/80 bg-emerald-900">
                  <img
                    src={HERO_PHOTO}
                    alt="Tech builder taking the Web2Hub Quiz"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                </div>

                {/* Top-right floating Web2Hub badge */}
                <div className="absolute -top-4 -right-2 sm:right-2 bg-white rounded-2xl px-4 py-2.5 shadow-xl border border-slate-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-900">
                    Try Live Question
                  </span>
                </div>

                {/* Floating Interactive A/B/C/D Pills overlapping photo */}
                <div className="absolute left-0 bottom-10 w-[84%] sm:w-[78%] space-y-2.5">
                  {HERO_PREVIEW_QUESTION.options.map((opt) => {
                    const isSelected = heroSelected === opt.key;
                    let pillStyle =
                      "bg-white/95 hover:bg-white text-slate-900 border-white";
                    let keyStyle = "bg-slate-950 text-white";

                    if (heroSelected !== null) {
                      if (opt.correct) {
                        pillStyle =
                          "bg-emerald-50 text-emerald-950 border-emerald-400";
                        keyStyle = "bg-emerald-600 text-white";
                      } else if (isSelected && !opt.correct) {
                        pillStyle = "bg-rose-50 text-rose-900 border-rose-300";
                        keyStyle = "bg-rose-600 text-white";
                      } else {
                        pillStyle =
                          "bg-white/80 text-slate-400 border-white/60";
                        keyStyle = "bg-slate-300 text-white";
                      }
                    }

                    return (
                      <motion.button
                        key={opt.key}
                        type="button"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setHeroSelected(opt.key)}
                        className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-full border shadow-lg shadow-emerald-950/15 backdrop-blur-md text-left transition-colors cursor-pointer ${pillStyle}`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${keyStyle}`}
                          >
                            {opt.key}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold truncate">
                            {opt.label}
                          </span>
                        </div>
                        {heroSelected !== null && opt.correct && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {heroSelected !== null && isSelected && !opt.correct && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Yellow Engagement Stat Badge */}
                <div className="hidden sm:flex flex-col justify-center absolute -bottom-5 right-2 bg-[#FACC15] text-slate-950 rounded-2xl px-4 py-3 shadow-xl border border-yellow-300">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900/70">
                    Web2Hub Quiz
                  </span>
                  <span className="font-display font-extrabold text-2xl leading-tight">
                    4 Tracks
                  </span>
                  <span className="text-[11px] font-semibold leading-tight">
                    Instant Score
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Partner / Capability Strip */}
          <div className="relative z-10 bg-slate-950/10 px-6 py-4 sm:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-bold text-slate-950/75">
              <span>Web Engineering</span>
              <span>UI/UX Design</span>
              <span>E-Commerce</span>
              <span>SEO &amp; Growth</span>
              <span>Cloud CI/CD</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* QUIZ TRACKS — Spacious, Photo-First Cards */}
      <section
        id="tracks"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
              Choose a Quiz Track
            </h2>
            <p className="mt-2 text-slate-500 text-base">
              Pick a topic and test your skills in under 5 minutes.
            </p>
          </div>

          {/* Minimal Setup Bar */}
          <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-full border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50">
              <User className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Your name"
                maxLength={28}
                className="bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none w-32 sm:w-40"
              />
            </div>

            <button
              type="button"
              onClick={() => setTimerEnabled((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                timerEnabled
                  ? "bg-amber-100 text-amber-900"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span>Timer: {timerEnabled ? "25s" : "Off"}</span>
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {QUIZ_TRACKS.map((track, idx) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group flex flex-col justify-between bg-white rounded-[28px] overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                {/* Track Photo */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={TRACK_PHOTOS[track.id] || TRACK_PHOTOS["all-round"]}
                    alt={track.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-900 shadow-sm">
                    {track.badge}
                  </span>
                </div>

                {/* Minimal Card Copy */}
                <div className="p-6 pb-4">
                  <h3 className="font-display font-bold text-lg text-slate-950 leading-snug">
                    {track.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500">
                    {track.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-4">
                  <span>{track.questions.length} Questions</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {track.durationMinutes} min
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onStartTrack(track)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-slate-950 text-white text-sm font-semibold group-hover:bg-emerald-600 transition-colors cursor-pointer active:scale-[0.98]"
                >
                  <span>Start Quiz</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ORGANIZED BY WEB2HUB & TOP CHALLENGERS — Clean & Airy */}
      <section
        id="leaderboard"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-stretch"
      >
        {/* Web2Hub Studio Card with Photo */}
        <div
          id="organizer"
          className="lg:col-span-6 bg-slate-950 text-white rounded-[32px] overflow-hidden shadow-xl flex flex-col justify-between"
        >
          <div className="relative h-56 sm:h-64 w-full overflow-hidden">
            <img
              src={STUDIO_PHOTO}
              alt="Web2Hub Engineering & Design Team"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <span className="absolute top-5 left-6 px-3.5 py-1.5 rounded-full bg-white/95 text-slate-950 text-xs font-bold">
              Official Organizer
            </span>
          </div>

          <div className="p-8 sm:p-10 pt-4 space-y-5">
            <div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                Web2Hub Technologies
              </h3>
              <p className="text-emerald-400 font-semibold text-sm mt-1">
                Create. Innovate. Elevate.
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Developer-led digital studio crafting modern websites, mobile apps,
              and UI/UX systems.
            </p>

            <a
              href={WEB2HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors"
            >
              <span>Visit Web2Hub.com</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Compact Top 4 Leaderboard */}
        <div className="lg:col-span-6 bg-white rounded-[32px] p-8 sm:p-10 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-950">
                    Leaderboard
                  </h3>
                  <p className="text-xs text-slate-400">Top recent scores</p>
                </div>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                Live
              </span>
            </div>

            <div className="space-y-3.5">
              {leaderboard.slice(0, 4).map((entry, idx) => (
                <div
                  key={`${entry.name}-${idx}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-slate-50/90"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        idx === 0
                          ? "bg-amber-400 text-slate-950"
                          : idx === 1
                          ? "bg-slate-300 text-slate-900"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-slate-900 truncate">
                        {entry.name}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {entry.track}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                      <Flame className="w-3 h-3" />
                      {entry.streak}
                    </span>
                    <span className="font-display font-bold text-sm text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full">
                      {entry.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-400">
            Complete any track above to add your score to the board.
          </p>
        </div>
      </section>
    </main>
  );
}
