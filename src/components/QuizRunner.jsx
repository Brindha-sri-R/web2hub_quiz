import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  X,
  XCircle,
} from "lucide-react";

const OPTION_KEYS = ["A", "B", "C", "D"];
const QUESTION_TIME_SECONDS = 25;

export default function QuizRunner({
  track,
  timerEnabled,
  onExit,
  onComplete,
}) {
  const questions = track.questions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SECONDS);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizStartedAt] = useState(() => Date.now());

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedIndex !== null || timedOut;
  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100;

  const handleSelectOption = useCallback(
    (idx) => {
      if (isAnswered) return;
      setSelectedIndex(idx);

      const isCorrect = idx === currentQuestion.correctIndex;
      const nextStreak = isCorrect ? streak + 1 : 0;
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));

      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          options: currentQuestion.options,
          correctIndex: currentQuestion.correctIndex,
          selectedIndex: idx,
          isCorrect,
          timedOut: false,
          explanation: currentQuestion.explanation,
          tag: currentQuestion.tag,
        },
      ]);
    },
    [isAnswered, currentQuestion, streak]
  );

  const handleNext = useCallback(() => {
    if (!isAnswered) return;

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setTimedOut(false);
      setTimeLeft(QUESTION_TIME_SECONDS);
    } else {
      const elapsedSeconds = Math.max(
        1,
        Math.round((Date.now() - quizStartedAt) / 1000)
      );
      onComplete({
        track,
        answers,
        bestStreak,
        elapsedSeconds,
      });
    }
  }, [
    isAnswered,
    currentIndex,
    questions.length,
    quizStartedAt,
    onComplete,
    track,
    answers,
    bestStreak,
  ]);

  // Per-question countdown timer
  useEffect(() => {
    if (!timerEnabled || isAnswered) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimedOut(true);
          setStreak(0);
          setAnswers((existing) => [
            ...existing,
            {
              questionId: currentQuestion.id,
              question: currentQuestion.question,
              options: currentQuestion.options,
              correctIndex: currentQuestion.correctIndex,
              selectedIndex: null,
              isCorrect: false,
              timedOut: true,
              explanation: currentQuestion.explanation,
              tag: currentQuestion.tag,
            },
          ]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerEnabled, isAnswered, currentIndex, currentQuestion]);

  // Keyboard shortcuts: 1-4 / A-D to select, Enter/Space to advance
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        return;
      }

      const key = e.key.toLowerCase();
      if (!isAnswered) {
        if (["1", "2", "3", "4"].includes(key)) {
          const idx = Number(key) - 1;
          if (idx < currentQuestion.options.length) {
            handleSelectOption(idx);
          }
        } else if (["a", "b", "c", "d"].includes(key)) {
          const idx = ["a", "b", "c", "d"].indexOf(key);
          if (idx < currentQuestion.options.length) {
            handleSelectOption(idx);
          }
        }
      } else if (key === "enter" || key === " ") {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAnswered, currentQuestion, handleSelectOption, handleNext]);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            aria-label="Exit quiz"
            className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div>
            <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
              {track.title}
            </p>
            <p className="text-sm font-bold text-slate-900">
              Question {currentIndex + 1} of {questions.length}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {streak > 0 && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold"
            >
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              <span>{streak} Streak</span>
            </motion.div>
          )}

          {timerEnabled && (
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold tabular-nums transition-colors ${
                timeLeft <= 6 && !isAnswered
                  ? "bg-rose-50 border-rose-300 text-rose-700 animate-pulse"
                  : "bg-white border-slate-200 text-slate-700"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{timeLeft}s</span>
            </div>
          )}
        </div>
      </div>

      {/* Smooth Progress Bar */}
      <div className="w-full h-2.5 bg-slate-200/80 rounded-full overflow-hidden mb-7">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg shadow-slate-200/50"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              {currentQuestion.tag}
            </span>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              Keys A–D or 1–4
            </span>
          </div>

          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-950 leading-snug mb-6">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((optionText, idx) => {
              const isSelected = selectedIndex === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let wrapperStyle =
                "bg-slate-50/70 hover:bg-slate-100 border-slate-200 text-slate-800 cursor-pointer";
              let keyBadgeStyle =
                "bg-white border border-slate-200 text-slate-700";

              if (isAnswered) {
                if (isCorrectOption) {
                  wrapperStyle =
                    "bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/20 cursor-default";
                  keyBadgeStyle = "bg-emerald-600 border-emerald-600 text-white";
                } else if (isSelected && !isCorrectOption) {
                  wrapperStyle =
                    "bg-rose-50 border-rose-400 text-rose-950 cursor-default";
                  keyBadgeStyle = "bg-rose-600 border-rose-600 text-white";
                } else {
                  wrapperStyle =
                    "bg-slate-50/40 border-slate-200/60 text-slate-400 cursor-default";
                  keyBadgeStyle =
                    "bg-slate-100 border-slate-200 text-slate-400";
                }
              }

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border text-left transition-all duration-150 ${wrapperStyle}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${keyBadgeStyle}`}
                    >
                      {OPTION_KEYS[idx]}
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-snug">
                      {optionText}
                    </span>
                  </div>

                  {isAnswered && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Feedback & Explanation */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="mt-6 pt-5 border-t border-slate-100 space-y-4"
              >
                <div
                  className={`rounded-2xl p-4 flex items-start gap-3 ${
                    selectedIndex === currentQuestion.correctIndex
                      ? "bg-emerald-50/90 border border-emerald-200 text-emerald-950"
                      : "bg-amber-50/90 border border-amber-200 text-amber-950"
                  }`}
                >
                  <Lightbulb
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      selectedIndex === currentQuestion.correctIndex
                        ? "text-emerald-600"
                        : "text-amber-600"
                    }`}
                  />
                  <div className="text-sm leading-relaxed">
                    <p className="font-bold mb-0.5">
                      {timedOut
                        ? "Time's up!"
                        : selectedIndex === currentQuestion.correctIndex
                        ? "Correct!"
                        : "Not quite — here's why:"}
                    </p>
                    <p className="opacity-90">{currentQuestion.explanation}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-400 hidden sm:inline">
                    Press Enter to continue
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ml-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-950 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors shadow-md cursor-pointer active:scale-[0.98]"
                  >
                    <span>
                      {currentIndex + 1 < questions.length
                        ? "Next Question"
                        : "View Results"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
