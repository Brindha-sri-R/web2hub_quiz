import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Send,
} from "lucide-react";
import { apiRequest } from "../lib/api";
import Button from "../components/ui/Button";
import { Card, StatusBadge } from "../components/ui/Card";
import { EmptyState, LoadingState, Modal } from "../components/ui/Feedback";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export default function QuizInterfacePage({
  user,
  round = 1,
  onNavigate,
  onSubmitted,
}) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedReview, setMarkedReview] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [startedAt] = useState(() => Date.now());
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError("");
    apiRequest(`/quiz/questions?round=${round}`)
      .then((data) => {
        setQuestions(data.questions || []);
      })
      .catch((err) => {
        setLoadError(err.message || "Unable to load quiz.");
      })
      .finally(() => setLoading(false));
  }, [user, round]);

  useEffect(() => {
    if (!result) return;
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#059669", "#34D399", "#0F172A"],
    });
  }, [result]);

  useEffect(() => {
    if (result || loading || loadError) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [result, loading, loadError]);

  if (!user) {
    return (
      <main className="bg-slate-50 py-16 px-4">
        <Card className="max-w-lg mx-auto text-center space-y-4" padding="p-8">
          <h1 className="font-display font-extrabold text-2xl text-slate-950">
            Login Required
          </h1>
          <p className="text-sm text-slate-600">
            Please sign in with your registered student account to enter the
            quiz session.
          </p>
          <div className="flex justify-center gap-3">
            <Button variant="secondary" onClick={() => onNavigate("login")}>
              Login
            </Button>
            <Button variant="primary" onClick={() => onNavigate("register")}>
              Register
            </Button>
          </div>
        </Card>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="bg-slate-50 py-16 px-4">
        <LoadingState label={`Loading Round ${round} questions...`} />
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="bg-slate-50 py-16 px-4">
        <div className="max-w-lg mx-auto">
          <EmptyState
            title="Quiz Unavailable"
            description={loadError}
            action={
              <Button variant="primary" onClick={() => onNavigate("dashboard")}>
                Back to Student Portal
              </Button>
            }
          />
        </div>
      </main>
    );
  }

  if (result) {
    return (
      <main className="bg-slate-50 py-16 px-4">
        <Card className="max-w-lg mx-auto text-center space-y-5" padding="p-8">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <StatusBadge
              status={result.round2Qualified ? "Qualified" : "Completed"}
            />
            <h1 className="font-display font-extrabold text-2xl text-slate-950">
              Round {round} Submitted!
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your marks:{" "}
              <strong>
                {result.attempt.score} / {result.attempt.totalQuestions}
              </strong>{" "}
              ({result.attempt.accuracy}% accuracy).
              {round === 1 && (
                <span className="block mt-1">
                  {result.round2Qualified
                    ? "You qualified for Round 2 (Final)!"
                    : "Your attempt has been recorded."}
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="secondary" onClick={() => onNavigate("leaderboard")}>
              View Leaderboard
            </Button>
            <Button variant="primary" onClick={() => onNavigate("dashboard")}>
              Back to Student Dashboard
            </Button>
          </div>
        </Card>
      </main>
    );
  }

  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const reviewCount = Object.values(markedReview).filter(Boolean).length;
  const unansweredCount = questions.length - answeredCount;
  const progressPercent =
    questions.length > 0
      ? Math.round((answeredCount / questions.length) * 100)
      : 0;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const toggleReview = () => {
    setMarkedReview((prev) => ({
      ...prev,
      [currentQ._id]: !prev[currentQ._id],
    }));
  };

  const handleConfirmSubmit = async () => {
    setSubmitting(true);
    try {
      const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      const data = await apiRequest("/quiz/submit", {
        method: "POST",
        body: JSON.stringify({
          round,
          answers,
          completionTimeSeconds: elapsed,
        }),
      });
      setSubmitModalOpen(false);
      setResult(data);
      if (onSubmitted) onSubmitted();
    } catch (err) {
      setSubmitModalOpen(false);
      setLoadError(err.message || "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-slate-50 min-h-[calc(100vh-4rem)] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Card
          padding="p-4 sm:px-6"
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Round {round} — {round === 1 ? "Preliminary" : "Final"}
              </span>
              <StatusBadge status="Individual Only" />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Progress: {answeredCount}/{questions.length} answered (
              {progressPercent}%)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 text-white font-mono text-sm font-bold">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>
                {mins}:{secs}
              </span>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setSubmitModalOpen(true)}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit</span>
            </Button>
          </div>
        </Card>

        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ._id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Card className="space-y-6" padding="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                        Question {currentIdx + 1} of {questions.length}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {currentQ.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={toggleReview}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        markedReview[currentQ._id]
                          ? "bg-amber-50 border-amber-300 text-amber-800"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>
                        {markedReview[currentQ._id]
                          ? "Marked for Review"
                          : "Mark for Review"}
                      </span>
                    </button>
                  </div>

                  <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-950 leading-snug">
                    {currentQ.question}
                  </h2>

                  <div className="space-y-3">
                    {currentQ.options.map((opt, idx) => {
                      const selected = answers[currentQ._id] === idx;
                      return (
                        <motion.button
                          key={opt}
                          type="button"
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQ._id]: idx,
                            }))
                          }
                          className={`w-full flex items-center gap-3.5 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            selected
                              ? "border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-100"
                              : "border-slate-200 bg-white hover:bg-slate-50 text-slate-800"
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                              selected
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {OPTION_LETTERS[idx]}
                          </span>
                          <span className="text-sm sm:text-base font-medium">
                            {opt}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Button
                      variant="secondary"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </Button>

                    {currentIdx < questions.length - 1 ? (
                      <Button
                        variant="primary"
                        onClick={() =>
                          setCurrentIdx((i) =>
                            Math.min(questions.length - 1, i + 1)
                          )
                        }
                      >
                        <span>Next Question</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button
                        variant="dark"
                        onClick={() => setSubmitModalOpen(true)}
                      >
                        <span>Review &amp; Submit</span>
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          <Card className="lg:col-span-4 space-y-5">
            <h3 className="font-display font-bold text-base text-slate-900">
              Question Navigation
            </h3>

            <div className="grid grid-cols-5 gap-2.5">
              {questions.map((q, idx) => {
                const isAnswered = answers[q._id] !== undefined;
                const isReview = Boolean(markedReview[q._id]);
                const isCurrent = idx === currentIdx;

                let btnStyle =
                  "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200";
                if (isReview) {
                  btnStyle = "bg-amber-100 text-amber-900 border-amber-300";
                } else if (isAnswered) {
                  btnStyle = "bg-emerald-600 text-white border-emerald-600";
                }

                return (
                  <button
                    key={q._id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-xl border text-sm font-bold transition-all cursor-pointer ${btnStyle} ${
                      isCurrent ? "ring-2 ring-slate-900 ring-offset-1" : ""
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-emerald-600" />
                  Answered
                </span>
                <strong>{answeredCount}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-slate-200" />
                  Unanswered
                </span>
                <strong>{unansweredCount}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-amber-300" />
                  Marked for Review
                </span>
                <strong>{reviewCount}</strong>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        title="Confirm Quiz Submission"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
            <span>
              You have answered <strong>{answeredCount}</strong> of{" "}
              <strong>{questions.length}</strong> questions (
              <strong>{unansweredCount}</strong> unanswered,{" "}
              <strong>{reviewCount}</strong> marked for review).
            </span>
          </div>
          <p className="text-sm text-slate-600">
            Are you sure you want to submit your responses?
          </p>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button
              variant="secondary"
              onClick={() => setSubmitModalOpen(false)}
              disabled={submitting}
            >
              Continue Quiz
            </Button>
            <Button
              variant="primary"
              onClick={handleConfirmSubmit}
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Confirm Submit"}
            </Button>
          </div>
        </div>
      </Modal>
    </main>
  );
}
