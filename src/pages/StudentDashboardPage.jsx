import { useState } from "react";
import {
  Award,
  Calendar,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  PlayCircle,
  Trophy,
  User,
} from "lucide-react";
import Button from "../components/ui/Button";
import { Card, StatusBadge } from "../components/ui/Card";
import DashboardSidebar from "../components/ui/DashboardSidebar";
import { EmptyState, Table } from "../components/ui/Feedback";

const SIDEBAR_ITEMS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "attempts", label: "Attempts & Scores", icon: ClipboardList },
  { key: "certificates", label: "Certificates", icon: Award },
  { key: "profile", label: "Profile", icon: User },
];

export default function StudentDashboardPage({
  user,
  attempts = [],
  config,
  onNavigate,
}) {
  const [activeTab, setActiveTab] = useState("overview");

  if (!user) {
    return (
      <main className="bg-slate-50 py-16 px-4">
        <Card className="max-w-lg mx-auto text-center space-y-5" padding="p-8">
          <h1 className="font-display font-extrabold text-2xl text-slate-950">
            Student Portal
          </h1>
          <p className="text-sm text-slate-600">
            Please sign in or register individually to view your quiz status,
            attempt Round 1 or Round 2, and track your marks.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="secondary" onClick={() => onNavigate("login")}>
              Login
            </Button>
            <Button variant="primary" onClick={() => onNavigate("register")}>
              Register Now
            </Button>
          </div>
        </Card>
      </main>
    );
  }

  const r1Attempt = attempts.find((a) => a.round === 1);
  const r2Attempt = attempts.find((a) => a.round === 2);

  const r1ConfigStatus = config?.round1Status || "Live";
  const r2ConfigStatus = config?.round2Status || "Upcoming";

  const round1Badge = r1Attempt ? "Completed" : r1ConfigStatus;
  const round2Badge = r2Attempt
    ? "Completed"
    : user.round2Qualified
    ? r2ConfigStatus === "Live"
      ? "Live"
      : "Qualified"
    : r1Attempt
    ? "Not Qualified"
    : "Upcoming";

  const canStartRound1 = !r1Attempt && r1ConfigStatus === "Live";
  const canStartRound2 =
    !r2Attempt && user.round2Qualified && r2ConfigStatus === "Live";

  const attemptColumns = [
    {
      key: "round",
      label: "Round",
      render: (r) =>
        r.round === 1 ? "Round 1 — Preliminary" : "Round 2 — Final",
    },
    {
      key: "score",
      label: "Marks",
      render: (r) => `${r.score} / ${r.totalQuestions}`,
    },
    {
      key: "accuracy",
      label: "Accuracy",
      render: (r) => `${r.accuracy}%`,
    },
    {
      key: "submittedAt",
      label: "Submitted",
      render: (r) => new Date(r.submittedAt).toLocaleString(),
    },
  ];

  return (
    <main className="bg-slate-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8">
        <DashboardSidebar
          title="Student Portal"
          subtitle={user.college}
          items={SIDEBAR_ITEMS}
          activeKey={activeTab}
          onSelect={setActiveTab}
          footer={
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => onNavigate("leaderboard")}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>View Leaderboards</span>
            </Button>
          }
        />

        <div className="flex-1 space-y-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <StatusBadge status="Individual Only" />
                    {user.round2Qualified && <StatusBadge status="Qualified" />}
                  </div>
                  <h1 className="font-display font-extrabold text-2xl text-slate-950">
                    Welcome, {user.fullName}
                  </h1>
                  <p className="text-sm text-slate-600 mt-1">
                    {canStartRound2
                      ? "You qualified for Round 2 and it is currently live!"
                      : canStartRound1
                      ? "Round 1 (Preliminary) is live. Start your individual session now."
                      : r2Attempt
                      ? "You have completed both rounds. Check the leaderboard for final rankings."
                      : r1Attempt
                      ? user.round2Qualified
                        ? "You qualified for Round 2! Wait for Round 2 to go live."
                        : "You completed Round 1. Round 2 is open to qualifiers only."
                      : "Round 1 is not currently open."}
                  </p>
                </div>

                {canStartRound1 && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => onNavigate("quiz", { round: 1 })}
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Start Round 1</span>
                  </Button>
                )}

                {canStartRound2 && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => onNavigate("quiz", { round: 2 })}
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Start Round 2</span>
                  </Button>
                )}
              </Card>

              <div className="grid sm:grid-cols-3 gap-4">
                <Card>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Participation
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-display font-bold text-lg text-slate-900">
                      {user.department}
                    </span>
                    <StatusBadge status="Individual Only" />
                  </div>
                </Card>

                <Card>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Round 1 (Preliminary)
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-display font-bold text-lg text-slate-900">
                      {r1Attempt
                        ? `${r1Attempt.score}/${r1Attempt.totalQuestions}`
                        : "Not Attempted"}
                    </span>
                    <StatusBadge status={round1Badge} />
                  </div>
                </Card>

                <Card>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Round 2 (Final)
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-display font-bold text-lg text-slate-900">
                      {r2Attempt
                        ? `${r2Attempt.score}/${r2Attempt.totalQuestions}`
                        : "Qualifiers Only"}
                    </span>
                    <StatusBadge status={round2Badge} />
                  </div>
                </Card>
              </div>

              <Card>
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  <h2 className="font-display font-bold text-lg text-slate-900">
                    One-Day Session Schedule
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                    <p className="font-bold text-slate-900">
                      Round 1 — Preliminary
                    </p>
                    <p className="text-slate-600 text-xs mt-1">
                      Dec 20, 2026 • 10:00 AM – 10:30 AM IST
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                    <p className="font-bold text-slate-900">
                      Round 2 — Final Session
                    </p>
                    <p className="text-slate-600 text-xs mt-1">
                      Dec 20, 2026 • 12:00 PM – 12:45 PM IST
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === "attempts" && (
            <Card>
              <h2 className="font-display font-bold text-xl text-slate-900 mb-4">
                Your Attempts &amp; Marks
              </h2>
              <Table
                columns={attemptColumns}
                rows={attempts}
                emptyTitle="No quiz attempts recorded yet"
                emptyDescription="Once you complete Round 1, your marks and accuracy will appear here."
                action={
                  canStartRound1 && (
                    <Button onClick={() => onNavigate("quiz", { round: 1 })}>
                      Start Round 1
                    </Button>
                  )
                }
              />
            </Card>
          )}

          {activeTab === "certificates" && (
            <Card>
              <h2 className="font-display font-bold text-xl text-slate-900 mb-4">
                Certificates
              </h2>
              {r1Attempt ? (
                <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    <div>
                      <p className="font-display font-bold text-slate-900">
                        Web2Hub Quiz Participation Certificate
                      </p>
                      <p className="text-xs text-slate-600">
                        Awarded to {user.fullName} ({user.college}) • Marks:{" "}
                        {r1Attempt.score}/{r1Attempt.totalQuestions}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status="Completed" />
                </div>
              ) : (
                <EmptyState
                  title="No certificates issued yet"
                  description="Complete Round 1 to unlock your participation record."
                />
              )}
            </Card>
          )}

          {activeTab === "profile" && (
            <Card>
              <h2 className="font-display font-bold text-xl text-slate-900 mb-5">
                Participant Profile
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                {[
                  { label: "Full Name", value: user.fullName },
                  { label: "Email", value: user.email },
                  { label: "Phone", value: user.phone },
                  { label: "College", value: user.college },
                  { label: "Department", value: user.department },
                  { label: "Year of Study", value: user.year },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70"
                  >
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </main>
  );
}
