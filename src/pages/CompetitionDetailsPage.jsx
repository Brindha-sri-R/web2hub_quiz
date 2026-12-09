import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  FileText,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import {
  COMPETITION_META,
  RECOGNITION_INFO,
  ROUNDS_INFO,
} from "../data/competitionData";
import Button from "../components/ui/Button";
import { Card, StatusBadge } from "../components/ui/Card";

export default function CompetitionDetailsPage({ onNavigate }) {
  return (
    <main className="bg-slate-50 py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge status="Individual Only" />
            <StatusBadge status="Live" />
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
            {COMPETITION_META.title} — Official Guidelines
          </h1>
          <p className="text-slate-600 max-w-3xl leading-relaxed">
            Complete details for the one-day quiz session covering eligibility,
            registration instructions, Round 1 (Preliminary) and Round 2 (Final)
            formats, qualification rules, and same-day schedule.
          </p>
        </div>

        {/* Overview + Eligibility */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <div className="flex items-center gap-2.5 mb-3">
              <FileText className="w-5 h-5 text-emerald-600" />
              <h2 className="font-display font-bold text-lg text-slate-900">
                Competition Overview
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Conducted by <strong>{COMPETITION_META.organizer}</strong>, this
              national inter-college online quiz tests technical knowledge,
              UI/UX fundamentals, and analytical speed across two structured
              rounds.
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-2.5 mb-3">
              <UserCheck className="w-5 h-5 text-emerald-600" />
              <h2 className="font-display font-bold text-lg text-slate-900">
                Eligibility &amp; Registration
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Open to UG &amp; PG students from any recognized college.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Strictly individual participation — no team entries.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Register with valid college, department &amp; contact details.</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Preliminary & Final Round Details */}
        <div className="space-y-4">
          <h2 className="font-display font-bold text-2xl text-slate-950">
            Two-Round Structure &amp; Qualification Process
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {ROUNDS_INFO.map((round) => (
              <Card key={round.id}>
                <StatusBadge status={round.badge} className="mb-3" />
                <h3 className="font-display font-bold text-lg text-slate-900">
                  {round.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2">{round.format}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <p>
                    <strong>Duration:</strong> {round.duration}
                  </p>
                  <p>
                    <strong>Questions:</strong> {round.questionsCount}
                  </p>
                  <p>
                    <strong>Access:</strong> {round.access}
                  </p>
                  <p>
                    <strong>Qualification:</strong> {round.qualification}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* One-Day Session Schedule */}
        <Card>
          <div className="flex items-center gap-2.5 mb-5">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display font-bold text-xl text-slate-900">
              One-Day Session Schedule
            </h2>
          </div>
          <div className="divide-y divide-slate-100">
            {COMPETITION_META.sessionSchedule.map((item) => (
              <div
                key={item.label}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="font-semibold text-sm text-slate-900">
                  {item.label}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-600">{item.time}</span>
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Rules & Regulations + Certificates */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <div className="flex items-center gap-2.5 mb-3">
              <ShieldAlert className="w-5 h-5 text-emerald-600" />
              <h2 className="font-display font-bold text-lg text-slate-900">
                Rules &amp; Regulations
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
              <li>Only one registration per student is permitted.</li>
              <li>Round 1 is open to all verified individual registrants.</li>
              <li>
                Round 2 access is restricted to Round 1 qualifiers based on
                admin-configured cutoff criteria.
              </li>
              <li>
                Tab switching, automated scripts, or external assistance will
                result in disqualification.
              </li>
            </ul>
          </Card>

          <Card>
            <div className="flex items-center gap-2.5 mb-3">
              <Award className="w-5 h-5 text-emerald-600" />
              <h2 className="font-display font-bold text-lg text-slate-900">
                Marks &amp; Certificates
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {RECOGNITION_INFO.map((r) => (
                <li key={r.title}>
                  <strong className="text-slate-900">{r.title}:</strong>{" "}
                  {r.detail}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Action CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200 p-6">
          <div>
            <p className="font-display font-bold text-lg text-slate-900">
              Ready to register for Round 1?
            </p>
            <p className="text-sm text-slate-500">
              Create your individual participant account to access the Student
              Portal.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={() => onNavigate("leaderboard")}>
              View Leaderboards
            </Button>
            <Button variant="primary" onClick={() => onNavigate("register")}>
              <span>Register Now</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
