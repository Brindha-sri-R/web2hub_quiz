import { ArrowUpRight, Sparkles } from "lucide-react";
import { WEB2HUB_URL } from "../data/quizData";

export default function Navbar({ view, onGoHome, onStartQuickQuiz }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 group cursor-pointer text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-950 text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-600 transition-colors duration-200">
            <span className="font-display font-extrabold text-sm tracking-tight">
              W2
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-lg tracking-tight text-slate-950">
              Web2Hub
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3 h-3" />
              Quiz
            </span>
          </div>
        </button>

        {/* Center nav (shown on landing) */}
        {view === "landing" && (
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#tracks"
              className="hover:text-slate-950 transition-colors"
            >
              Quiz Tracks
            </a>
            <a
              href="#leaderboard"
              className="hover:text-slate-950 transition-colors"
            >
              Leaderboard
            </a>
            <a
              href="#organizer"
              className="hover:text-slate-950 transition-colors"
            >
              Organized by Web2Hub
            </a>
          </nav>
        )}

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={WEB2HUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
          >
            <span>web2hub.com</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {view === "landing" ? (
            <button
              type="button"
              onClick={onStartQuickQuiz}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-950 text-white hover:bg-emerald-600 transition-all duration-200 shadow-sm cursor-pointer active:scale-[0.98]"
            >
              Start Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              All Tracks
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
