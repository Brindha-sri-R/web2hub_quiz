import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, Search, Trophy } from "lucide-react";
import { apiRequest } from "../lib/api";
import { Card, StatusBadge } from "../components/ui/Card";
import { LoadingState, Table } from "../components/ui/Feedback";
import { Input, Select } from "../components/ui/FormControls";

export default function LeaderboardPage() {
  const [roundTab, setRoundTab] = useState("prelim"); // 'prelim' | 'final'
  const [search, setSearch] = useState("");
  const [collegeFilter, setCollegeFilter] = useState("all");
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const roundNum = roundTab === "prelim" ? 1 : 2;
    setLoading(true);
    apiRequest(`/leaderboard?round=${roundNum}`)
      .then((data) => {
        setEntries(data.entries || []);
      })
      .catch(() => {
        setEntries([]);
      })
      .finally(() => setLoading(false));
  }, [roundTab]);

  const collegeOptions = useMemo(() => {
    const unique = Array.from(new Set(entries.map((r) => r.college)));
    return [
      { value: "all", label: "All Colleges" },
      ...unique.map((c) => ({ value: c, label: c })),
    ];
  }, [entries]);

  const filteredRows = useMemo(() => {
    return entries.filter((row) => {
      const matchesSearch =
        row.name.toLowerCase().includes(search.toLowerCase()) ||
        row.college.toLowerCase().includes(search.toLowerCase());
      const matchesCollege =
        collegeFilter === "all" || row.college === collegeFilter;
      return matchesSearch && matchesCollege;
    });
  }, [entries, search, collegeFilter]);

  const podium = entries.slice(0, 3);

  const columns = [
    {
      key: "rank",
      label: "Rank",
      render: (r) => (
        <span className="font-display font-bold text-slate-900">#{r.rank}</span>
      ),
    },
    {
      key: "name",
      label: "Student Name",
      render: (r) => (
        <span className="font-semibold text-slate-900">{r.name}</span>
      ),
    },
    { key: "college", label: "College" },
    {
      key: "score",
      label: "Marks",
      render: (r) => (
        <span className="font-semibold text-emerald-700">
          {r.score} / {r.total}
        </span>
      ),
    },
    { key: "accuracy", label: "Accuracy" },
    { key: "time", label: "Completion Time" },
    {
      key: "status",
      label: "Status",
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <main className="bg-slate-50 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <StatusBadge status="Live" className="mb-2" />
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight">
              Competition Leaderboards
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Live individual rankings from MongoDB for Preliminary (Round 1)
              and Final (Round 2).
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => {
                setRoundTab("prelim");
                setCollegeFilter("all");
              }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                roundTab === "prelim"
                  ? "bg-emerald-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Preliminary (Round 1)
            </button>
            <button
              type="button"
              onClick={() => {
                setRoundTab("final");
                setCollegeFilter("all");
              }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                roundTab === "final"
                  ? "bg-emerald-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Final (Round 2)
            </button>
          </div>
        </div>

        {loading ? (
          <LoadingState label="Loading live leaderboard..." />
        ) : (
          <>
            {podium.length > 0 && (
              <div className="grid md:grid-cols-3 gap-5">
                {podium.map((entry, idx) => (
                  <motion.div
                    key={`${roundTab}-${entry.id}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                  >
                    <Card
                      hover
                      className={`relative h-full ${
                        idx === 0
                          ? "border-emerald-300 ring-1 ring-emerald-200"
                          : ""
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                            idx === 0
                              ? "bg-amber-100 text-amber-900"
                              : idx === 1
                              ? "bg-slate-200 text-slate-800"
                              : "bg-orange-100 text-orange-900"
                          }`}
                        >
                          {idx === 0 ? (
                            <Trophy className="w-3.5 h-3.5" />
                          ) : (
                            <Award className="w-3.5 h-3.5" />
                          )}
                          Rank #{entry.rank}
                        </span>
                        <span className="font-display font-extrabold text-lg text-emerald-700">
                          {entry.score}/{entry.total}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900">
                        {entry.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {entry.college}
                      </p>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                        <span>Accuracy: {entry.accuracy}</span>
                        <span>Time: {entry.time}</span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            <Card padding="p-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  id="lb-search"
                  placeholder="Search student or college..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  rightElement={<Search className="w-4 h-4 text-slate-400" />}
                />
                <Select
                  id="lb-college"
                  options={collegeOptions}
                  value={collegeFilter}
                  onChange={(e) => setCollegeFilter(e.target.value)}
                />
              </div>
            </Card>

            <Table
              columns={columns}
              rows={filteredRows}
              emptyTitle="No submissions yet for this round"
              emptyDescription="Scores will appear here as soon as registered students complete the round."
            />
          </>
        )}
      </div>
    </main>
  );
}
