import express from "express";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import Attempt from "../models/Attempt.js";
import CompetitionConfig from "../models/CompetitionConfig.js";
import Question from "../models/Question.js";
import User from "../models/User.js";

const router = express.Router();

router.use(requireAuth, requireAdmin);

// GET /api/admin/overview
router.get("/overview", async (_req, res) => {
  try {
    const [totalRegistrations, round1Completed, round2Qualifiers, collegeStats] =
      await Promise.all([
        User.countDocuments({ role: "student" }),
        Attempt.countDocuments({ round: 1 }),
        User.countDocuments({ role: "student", round2Qualified: true }),
        User.aggregate([
          { $match: { role: "student" } },
          {
            $group: {
              _id: "$college",
              registrations: { $sum: 1 },
              qualified: {
                $sum: { $cond: ["$round2Qualified", 1, 0] },
              },
            },
          },
          { $sort: { registrations: -1 } },
        ]),
      ]);

    return res.json({
      stats: {
        totalRegistrations,
        collegesCount: collegeStats.length,
        round1Completed,
        round2Qualifiers,
      },
      colleges: collegeStats.map((c, idx) => ({
        id: `col-${idx}`,
        college: c._id,
        registrations: c.registrations,
        qualified: c.qualified,
      })),
    });
  } catch (err) {
    console.error("Admin overview error:", err);
    return res.status(500).json({ error: "Failed to load admin overview." });
  }
});

// GET & PUT /api/admin/config
router.get("/config", async (_req, res) => {
  const config = await CompetitionConfig.findOne({ key: "singleton" });
  return res.json({ config });
});

router.put("/config", async (req, res) => {
  try {
    const allowed = [
      "round1Status",
      "round2Status",
      "cutoffMode",
      "cutoffValue",
      "maxParticipants",
      "prelimPublished",
      "finalPublished",
    ];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const config = await CompetitionConfig.findOneAndUpdate(
      { key: "singleton" },
      updates,
      { new: true, upsert: true }
    );
    return res.json({ config });
  } catch {
    return res.status(500).json({ error: "Failed to update config." });
  }
});

// POST /api/admin/qualify/recalculate — Re-evaluate Round 2 qualifiers from Round 1 attempts
router.post("/qualify/recalculate", async (_req, res) => {
  try {
    const config = await CompetitionConfig.findOne({ key: "singleton" });
    const attempts = await Attempt.find({ round: 1 }).sort({
      score: -1,
      completionTimeSeconds: 1,
    });

    await User.updateMany({ role: "student" }, { round2Qualified: false });

    const qualifiedIds = [];
    attempts.forEach((a, idx) => {
      let qualifies = false;
      if (config.cutoffMode === "min_percentage") {
        qualifies = a.accuracy >= config.cutoffValue;
      } else if (config.cutoffMode === "min_score") {
        qualifies = a.score >= config.cutoffValue;
      } else if (config.cutoffMode === "top_n") {
        qualifies = idx < config.cutoffValue;
      }
      if (qualifies) qualifiedIds.push(a.user);
    });

    if (qualifiedIds.length > 0) {
      await User.updateMany(
        { _id: { $in: qualifiedIds } },
        { round2Qualified: true }
      );
    }

    return res.json({ qualifiedCount: qualifiedIds.length });
  } catch (err) {
    console.error("Recalculate error:", err);
    return res.status(500).json({ error: "Failed to recalculate qualifiers." });
  }
});

// Question Bank CRUD
router.get("/questions", async (_req, res) => {
  const questions = await Question.find().sort({ round: 1, createdAt: 1 });
  return res.json({ questions });
});

router.post("/questions", async (req, res) => {
  try {
    const { round, category, question, options, correctIndex } = req.body || {};
    const created = await Question.create({
      round: Number(round) === 2 ? 2 : 1,
      category: category?.trim() || "General",
      question: question?.trim(),
      options,
      correctIndex: Number(correctIndex) || 0,
    });
    return res.status(201).json({ question: created });
  } catch (err) {
    return res.status(400).json({ error: err.message || "Invalid question." });
  }
});

router.delete("/questions/:id", async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  return res.json({ deleted: true });
});

// Participants list & manual qualification toggle
router.get("/participants", async (_req, res) => {
  const students = await User.find({ role: "student" })
    .select("-passwordHash")
    .sort({ createdAt: -1 });
  const attempts = await Attempt.find({ round: 1 }).select("user score totalQuestions accuracy");
  const attemptMap = new Map(attempts.map((a) => [a.user.toString(), a]));

  const rows = students.map((s) => {
    const a = attemptMap.get(s._id.toString());
    return {
      id: s._id,
      name: s.fullName,
      email: s.email,
      college: s.college,
      department: s.department,
      year: s.year,
      score: a ? `${a.score}/${a.totalQuestions}` : "Not attempted",
      status: s.round2Qualified ? "Qualified" : "Not Qualified",
      round2Qualified: s.round2Qualified,
    };
  });

  return res.json({ participants: rows });
});

router.patch("/participants/:id/qualification", async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { round2Qualified: Boolean(req.body?.round2Qualified) },
    { new: true }
  ).select("-passwordHash");
  return res.json({ user });
});

export default router;
