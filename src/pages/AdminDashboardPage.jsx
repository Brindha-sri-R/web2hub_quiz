import { useCallback, useEffect, useState } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Layers,
  Settings,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import { apiRequest } from "../lib/api";
import Button from "../components/ui/Button";
import { Card, StatusBadge } from "../components/ui/Card";
import DashboardSidebar from "../components/ui/DashboardSidebar";
import { LoadingState, Table } from "../components/ui/Feedback";
import { Input, Select } from "../components/ui/FormControls";

const ADMIN_TABS = [
  { key: "overview", label: "Overview Analytics", icon: BarChart3 },
  { key: "rounds", label: "Rounds & Cutoff", icon: Layers },
  { key: "questions", label: "Question Bank", icon: BookOpen },
  { key: "participants", label: "Participants", icon: Users },
  { key: "results", label: "Results & Leaderboard", icon: Trophy },
  { key: "certificates", label: "Certificates", icon: Award },
];

export default function AdminDashboardPage({ user, onNavigate }) {
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState({
    stats: {
      totalRegistrations: 0,
      collegesCount: 0,
      round1Completed: 0,
      round2Qualifiers: 0,
    },
    colleges: [],
  });
  const [questions, setQuestions] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [config, setConfig] = useState({
    round1Status: "Live",
    round2Status: "Upcoming",
    cutoffMode: "min_percentage",
    cutoffValue: 60,
    prelimPublished: true,
    finalPublished: false,
  });
  const [savedNotice, setSavedNotice] = useState("");

  // New question form
  const [newQ, setNewQ] = useState({
    round: 1,
    category: "Web Engineering",
    question: "",
    opt0: "",
    opt1: "",
    opt2: "",
    opt3: "",
    correctIndex: 0,
  });

  const loadAdminData = useCallback(async () => {
    if (!user || user.role !== "admin") {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [ov, cfg, qs, ps] = await Promise.all([
        apiRequest("/admin/overview"),
        apiRequest("/admin/config"),
        apiRequest("/admin/questions"),
        apiRequest("/admin/participants"),
      ]);
      setOverview(ov);
      if (cfg.config) setConfig(cfg.config);
      setQuestions(qs.questions || []);
      setParticipants(ps.participants || []);
    } catch {
      // Ignore load errors
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  if (!user || user.role !== "admin") {
    return (
      <main className="bg-slate-50 py-16 px-4">
        <Card className="max-w-lg mx-auto text-center space-y-4" padding="p-8">
          <h1 className="font-display font-extrabold text-2xl text-slate-950">
            Admin Console Access
          </h1>
          <p className="text-sm text-slate-600">
            Please sign in with an administrator account (default seeded admin:{" "}
            <code>admin@web2hub.com</code> / <code>Admin@Web2Hub2026</code>) to
            manage rounds, questions, and participants.
          </p>
          <Button variant="primary" onClick={() => onNavigate("login")}>
            Go to Login
          </Button>
        </Card>
      </main>
    );
  }

  const handleSaveConfig = async (nextConfig = config) => {
    const data = await apiRequest("/admin/config", {
      method: "PUT",
      body: JSON.stringify(nextConfig),
    });
    if (data.config) setConfig(data.config);
    setSavedNotice("Configuration saved to MongoDB.");
    setTimeout(() => setSavedNotice(""), 2500);
  };

  const handleRecalculate = async () => {
    await handleSaveConfig();
    const res = await apiRequest("/admin/qualify/recalculate", {
      method: "POST",
    });
    setSavedNotice(`Recalculated: ${res.qualifiedCount} students qualified.`);
    loadAdminData();
    setTimeout(() => setSavedNotice(""), 3000);
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!newQ.question.trim()) return;
    await apiRequest("/admin/questions", {
      method: "POST",
      body: JSON.stringify({
        round: Number(newQ.round),
        category: newQ.category,
        question: newQ.question,
        options: [newQ.opt0, newQ.opt1, newQ.opt2, newQ.opt3],
        correctIndex: Number(newQ.correctIndex),
      }),
    });
    setNewQ({
      round: 1,
      category: "Web Engineering",
      question: "",
      opt0: "",
      opt1: "",
      opt2: "",
      opt3: "",
      correctIndex: 0,
    });
    loadAdminData();
  };

  const handleDeleteQuestion = async (id) => {
    await apiRequest(`/admin/questions/${id}`, { method: "DELETE" });
    loadAdminData();
  };

  const handleToggleQualification = async (participant) => {
    await apiRequest(`/admin/participants/${participant.id}/qualification`, {
      method: "PATCH",
      body: JSON.stringify({ round2Qualified: !participant.round2Qualified }),
    });
    loadAdminData();
  };

  const collegeColumns = [
    { key: "college", label: "College Name" },
    { key: "registrations", label: "Registrations" },
    { key: "qualified", label: "Round 2 Qualified" },
  ];

  const participantColumns = [
    { key: "name", label: "Student" },
    { key: "college", label: "College" },
    { key: "score", label: "Round 1 Marks" },
    {
      key: "status",
      label: "Qualification",
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: "action",
      label: "Action",
      render: (r) => (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => handleToggleQualification(r)}
        >
          {r.round2Qualified ? "Revoke R2" : "Qualify R2"}
        </Button>
      ),
    },
  ];

  return (
    <main className="bg-slate-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8">
        <DashboardSidebar
          title="Admin Console"
          subtitle="Web2Hub MERN Backend"
          items={ADMIN_TABS}
          activeKey={tab}
          onSelect={setTab}
        />

        <div className="flex-1 space-y-6">
          {loading ? (
            <LoadingState label="Loading admin data from MongoDB..." />
          ) : (
            <>
              {tab === "overview" && (
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      {
                        label: "Total Registrations",
                        value: overview.stats.totalRegistrations,
                      },
                      {
                        label: "Colleges Participating",
                        value: overview.stats.collegesCount,
                      },
                      {
                        label: "Round 1 Completions",
                        value: overview.stats.round1Completed,
                      },
                      {
                        label: "Round 2 Qualifiers",
                        value: overview.stats.round2Qualifiers,
                      },
                    ].map((stat) => (
                      <Card key={stat.label}>
                        <p className="text-xs font-semibold text-slate-500">
                          {stat.label}
                        </p>
                        <p className="font-display font-extrabold text-3xl text-slate-950 mt-2">
                          {stat.value}
                        </p>
                      </Card>
                    ))}
                  </div>

                  <Card>
                    <h2 className="font-display font-bold text-lg text-slate-900 mb-4">
                      College-Wise Participation
                    </h2>
                    <Table
                      columns={collegeColumns}
                      rows={overview.colleges}
                      emptyTitle="No student registrations yet"
                      emptyDescription="Colleges will appear here as students register."
                    />
                  </Card>
                </div>
              )}

              {tab === "rounds" && (
                <div className="space-y-6">
                  <Card className="space-y-5">
                    <div className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-emerald-600" />
                      <h2 className="font-display font-bold text-xl text-slate-900">
                        Competition &amp; Round Management
                      </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Select
                        id="r1-status"
                        label="Round 1 (Preliminary) Status"
                        value={config.round1Status}
                        onChange={(e) =>
                          setConfig((c) => ({
                            ...c,
                            round1Status: e.target.value,
                          }))
                        }
                        options={[
                          { value: "Upcoming", label: "Upcoming" },
                          { value: "Live", label: "Live" },
                          { value: "Completed", label: "Completed" },
                        ]}
                      />
                      <Select
                        id="r2-status"
                        label="Round 2 (Final) Status"
                        value={config.round2Status}
                        onChange={(e) =>
                          setConfig((c) => ({
                            ...c,
                            round2Status: e.target.value,
                          }))
                        }
                        options={[
                          { value: "Upcoming", label: "Upcoming" },
                          { value: "Live", label: "Live" },
                          { value: "Completed", label: "Completed" },
                        ]}
                      />
                    </div>
                  </Card>

                  <Card className="space-y-5">
                    <h3 className="font-display font-bold text-lg text-slate-900">
                      Configurable Round 2 Qualification Criteria
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Select
                        id="cutoff-mode"
                        label="Qualification Rule"
                        value={config.cutoffMode}
                        onChange={(e) =>
                          setConfig((c) => ({
                            ...c,
                            cutoffMode: e.target.value,
                          }))
                        }
                        options={[
                          {
                            value: "min_percentage",
                            label: "Minimum Score Percentage (%)",
                          },
                          {
                            value: "top_n",
                            label: "Top N Overall Participants",
                          },
                          {
                            value: "min_score",
                            label: "Minimum Raw Score",
                          },
                        ]}
                      />
                      <Input
                        id="cutoff-val"
                        type="number"
                        label={
                          config.cutoffMode === "top_n"
                            ? "Number of Qualifiers"
                            : "Threshold Value"
                        }
                        value={config.cutoffValue}
                        onChange={(e) =>
                          setConfig((c) => ({
                            ...c,
                            cutoffValue: Number(e.target.value),
                          }))
                        }
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      {savedNotice ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          {savedNotice}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Individual Participation Only
                        </span>
                      )}
                      <div className="flex gap-2.5">
                        <Button
                          variant="secondary"
                          onClick={() => handleSaveConfig()}
                        >
                          Save Settings
                        </Button>
                        <Button variant="primary" onClick={handleRecalculate}>
                          Save &amp; Recalculate Qualifiers
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {tab === "questions" && (
                <div className="space-y-6">
                  <Card>
                    <h2 className="font-display font-bold text-lg text-slate-900 mb-4">
                      Add New Question
                    </h2>
                    <form onSubmit={handleAddQuestion} className="space-y-4">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Select
                          id="q-round"
                          label="Round"
                          value={newQ.round}
                          onChange={(e) =>
                            setNewQ((p) => ({ ...p, round: e.target.value }))
                          }
                          options={[
                            { value: 1, label: "Round 1 (Preliminary)" },
                            { value: 2, label: "Round 2 (Final)" },
                          ]}
                        />
                        <Input
                          id="q-cat"
                          label="Category"
                          value={newQ.category}
                          onChange={(e) =>
                            setNewQ((p) => ({ ...p, category: e.target.value }))
                          }
                        />
                        <Select
                          id="q-correct"
                          label="Correct Option"
                          value={newQ.correctIndex}
                          onChange={(e) =>
                            setNewQ((p) => ({
                              ...p,
                              correctIndex: e.target.value,
                            }))
                          }
                          options={[
                            { value: 0, label: "Option A" },
                            { value: 1, label: "Option B" },
                            { value: 2, label: "Option C" },
                            { value: 3, label: "Option D" },
                          ]}
                        />
                      </div>
                      <Input
                        id="q-text"
                        label="Question Text"
                        required
                        value={newQ.question}
                        onChange={(e) =>
                          setNewQ((p) => ({ ...p, question: e.target.value }))
                        }
                      />
                      <div className="grid sm:grid-cols-2 gap-3">
                        <Input
                          id="q-o0"
                          placeholder="Option A"
                          required
                          value={newQ.opt0}
                          onChange={(e) =>
                            setNewQ((p) => ({ ...p, opt0: e.target.value }))
                          }
                        />
                        <Input
                          id="q-o1"
                          placeholder="Option B"
                          required
                          value={newQ.opt1}
                          onChange={(e) =>
                            setNewQ((p) => ({ ...p, opt1: e.target.value }))
                          }
                        />
                        <Input
                          id="q-o2"
                          placeholder="Option C"
                          required
                          value={newQ.opt2}
                          onChange={(e) =>
                            setNewQ((p) => ({ ...p, opt2: e.target.value }))
                          }
                        />
                        <Input
                          id="q-o3"
                          placeholder="Option D"
                          required
                          value={newQ.opt3}
                          onChange={(e) =>
                            setNewQ((p) => ({ ...p, opt3: e.target.value }))
                          }
                        />
                      </div>
                      <Button type="submit" variant="primary">
                        Add Question to Bank
                      </Button>
                    </form>
                  </Card>

                  <Card className="space-y-4">
                    <h2 className="font-display font-bold text-xl text-slate-900">
                      Question Bank ({questions.length})
                    </h2>
                    <div className="divide-y divide-slate-100">
                      {questions.map((q, idx) => (
                        <div
                          key={q._id}
                          className="py-3.5 flex items-start justify-between gap-4"
                        >
                          <div>
                            <p className="text-xs font-bold text-emerald-700">
                              Round {q.round} • Q{idx + 1} • {q.category}
                            </p>
                            <p className="text-sm font-medium text-slate-900 mt-0.5">
                              {q.question}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteQuestion(q._id)}
                            aria-label="Delete question"
                            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              )}

              {tab === "participants" && (
                <Card className="space-y-4">
                  <h2 className="font-display font-bold text-xl text-slate-900">
                    Registered Participants ({participants.length})
                  </h2>
                  <Table
                    columns={participantColumns}
                    rows={participants}
                    emptyTitle="No registered students yet"
                    emptyDescription="Students will appear here after registering."
                  />
                </Card>
              )}

              {tab === "results" && (
                <Card className="space-y-5">
                  <h2 className="font-display font-bold text-xl text-slate-900">
                    Results &amp; Leaderboard Publication
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-sm text-slate-900">
                          Round 1 (Preliminary)
                        </p>
                        <StatusBadge
                          status={
                            config.prelimPublished ? "Published" : "Draft"
                          }
                          className="mt-1.5"
                        />
                      </div>
                      <Button
                        variant={
                          config.prelimPublished ? "secondary" : "primary"
                        }
                        size="sm"
                        onClick={() =>
                          handleSaveConfig({
                            ...config,
                            prelimPublished: !config.prelimPublished,
                          })
                        }
                      >
                        {config.prelimPublished ? "Unpublish" : "Publish"}
                      </Button>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-sm text-slate-900">
                          Round 2 (Final)
                        </p>
                        <StatusBadge
                          status={config.finalPublished ? "Published" : "Draft"}
                          className="mt-1.5"
                        />
                      </div>
                      <Button
                        variant={config.finalPublished ? "secondary" : "primary"}
                        size="sm"
                        onClick={() =>
                          handleSaveConfig({
                            ...config,
                            finalPublished: !config.finalPublished,
                          })
                        }
                      >
                        {config.finalPublished ? "Unpublish" : "Publish"}
                      </Button>
                    </div>
                  </div>
                </Card>
              )}

              {tab === "certificates" && (
                <Card className="space-y-4">
                  <h2 className="font-display font-bold text-xl text-slate-900">
                    Certificate Management
                  </h2>
                  <p className="text-sm text-slate-600">
                    Participation records are automatically tracked in MongoDB
                    for every student who completes Round 1 or Round 2.
                  </p>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
