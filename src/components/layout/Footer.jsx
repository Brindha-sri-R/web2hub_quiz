import { ArrowUpRight, Mail } from "lucide-react";
import { WEB2HUB_URL } from "../../data/competitionData";
import BrandLogo from "../ui/BrandLogo";

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <BrandLogo dark onClick={() => onNavigate("landing")} />
          <p className="text-sm text-slate-400 leading-relaxed">
            Inter-College Online Quiz Challenge organized by Web2Hub
            Technologies — individual participation across two competitive
            rounds.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
            Competition
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate("competition")}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Competition Details
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("leaderboard")}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Leaderboards
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("register")}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Student Registration
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("login")}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Participant Login
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
            Portals
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate("dashboard")}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Student Dashboard
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("quiz")}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Exam Interface Preview
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate("admin")}
                className="hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Admin Dashboard UI
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
            Organized By
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={WEB2HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                <span>web2hub.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href="mailto:web2hub.official@gmail.com"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white"
              >
                <Mail className="w-4 h-4" />
                <span>web2hub.official@gmail.com</span>
              </a>
            </li>
            <li className="text-xs text-slate-500 pt-1">
              Phase 1 UI Foundation — Backend &amp; live scoring pending Phase 2.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Web2Hub Technologies. All rights
            reserved.
          </p>
          <p>Individual Participation Only • Preliminary &amp; Final Rounds</p>
        </div>
      </div>
    </footer>
  );
}
