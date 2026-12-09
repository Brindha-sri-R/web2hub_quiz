import express from "express";
import Attempt from "../models/Attempt.js";
import CompetitionConfig from "../models/CompetitionConfig.js";

const router = express.Router();

function formatSeconds(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}

// GET /api/leaderboard?round=1|2
router.get("/", async (req, res) => {
  try {
    const round = Number(req.query.round) === 2 ? 2 : 1;
    const config = await CompetitionConfig.findOne({ key: "singleton" });
    const published =
      round === 1 ? config?.prelimPublished : config?.finalPublished;

    const attempts = await Attempt.find({ round })
      .populate("user", "fullName college round2Qualified")
      .sort({ score: -1, completionTimeSeconds: 1, submittedAt: 1 })
      .limit(100);

    const entries = attempts
      .filter((a) => a.user)
      .map((a, idx) => ({
        id: a._id,
        rank: idx + 1,
        name: a.user.fullName,
        college: a.user.college,
        score: a.score,
        total: a.totalQuestions,
        accuracy: `${a.accuracy}%`,
        time: formatSeconds(a.completionTimeSeconds),
        status:
          round === 1
            ? a.user.round2Qualified
              ? "Qualified"
              : "Not Qualified"
            : "Completed",
      }));

    return res.json({ round, published: Boolean(published), entries });
  } catch (err) {
    console.error("Leaderboard error:", err);
    return res.status(500).json({ error: "Failed to fetch leaderboard." });
  }
});

export default router;
