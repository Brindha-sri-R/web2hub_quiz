import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Home,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { WEB2HUB_URL } from "../data/quizData";

export default function ResultsView({
  result,
  playerName,
  onRetake,
  onGoHome,
}) {
  const { track, answers, bestStreak, elapsedSeconds } = result;
  const total = answers.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const percentage = Math.round((correctCount / total) * 100);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (percentage >= 60) {
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#22C55E", "#FACC15", "#0F172A", "#38BDF8"],
      });
    }
  }, [percentage]);

  const badgeTitle =
    percentage === 100
      ? "Web2Hub Master Architect"
      : percentage >= 80
      ? "Senior Digital Builder"
      : percentage >= 60
      ? "Rising Tech Innovator"
      : "Web2Hub Explorer";

  const handleCopyScorecard = async () => {
    const summary = `I scored ${percentage}% (${correctCount}/${total}) on "${track.title}" conducted by Web2Hub (${WEB2HUB_URL})! Best Streak: ${bestStreak}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      {/* Score Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-[32px] p-6 sm:p-10 border border-slate-200 shadow-xl shadow-slate-200/50"
      >
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Score Circle */}
          <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="10"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#16A34A"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 52}
                initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                animate={{
                  strokeDashoffset:
                    2 * Math.PI * 52 * (1 - percentage / 100),
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display font-extrabold text-4xl text-slate-950">
                {percentage}%
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {correctCount}/{total} Correct
              </span>
            </div>
          </div>

          {/* Summary Info */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>{badgeTitle}</span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
              {playerName ? `Great effort, ${playerName}!` : "Quiz Complete!"}
            </h1>

            <p className="text-sm text-slate-600">
              Track: <strong className="text-slate-900">{track.title}</strong> •
              Conducted by{" "}
              <a
                href={WEB2HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-semibold underline underline-offset-2"
              >
                Web2Hub
              </a>
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-bold">
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                Best Streak: {bestStreak}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                Time: {elapsedSeconds}s
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Track</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>All Tracks</span>
            </button>

            <button
              type="button"
              onClick={handleCopyScorecard}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Share Score</span>
                </>
              )}
            </button>
          </div>

          <a
            href={WEB2HUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-sm font-bold transition-colors"
          >
            <span>Explore Web2Hub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* Answer Review */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <h2 className="font-display font-bold text-xl text-slate-950">
          Answer Review
        </h2>

        <div className="space-y-3">
          {answers.map((item, idx) => (
            <div
              key={item.questionId}
              className={`p-4 sm:p-5 rounded-2xl border ${
                item.isCorrect
                  ? "bg-emerald-50/40 border-emerald-200"
                  : "bg-rose-50/40 border-rose-200"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Q{idx + 1} • {item.tag}
                  </span>
                  <p className="font-semibold text-slate-900">
                    {item.question}
                  </p>
                </div>
                {item.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-1" />
                )}
              </div>

              <div className="mt-3 text-sm space-y-1">
                {!item.isCorrect && (
                  <p className="text-rose-700 font-medium">
                    Your answer:{" "}
                    {item.timedOut
                      ? "Timed out"
                      : item.options[item.selectedIndex]}
                  </p>
                )}
                <p className="text-emerald-800 font-semibold">
                  Correct answer: {item.options[item.correctIndex]}
                </p>
                <p className="text-slate-600 text-xs pt-1 leading-relaxed">
                  {item.explanation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
